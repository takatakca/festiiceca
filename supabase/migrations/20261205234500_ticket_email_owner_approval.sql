-- FESTI-ICE: no email can be sent without one exact owner approval.
-- Applies only to the confirmed authoritative PostgreSQL service. No DDL
-- was executed on a production database by this code commit.
CREATE TABLE IF NOT EXISTS public.ticket_email_outbound_authorizations (
  order_id uuid PRIMARY KEY REFERENCES public.orders(id),
  approved_recipient text NOT NULL CHECK (
    length(approved_recipient) BETWEEN 5 AND 250 AND
    approved_recipient !~ '[[:space:]]'
  ),
  approved_by text NOT NULL CHECK (length(approved_by) BETWEEN 8 AND 160),
  approval_reason text NOT NULL CHECK (length(trim(approval_reason)) BETWEEN 10 AND 500),
  approved_at timestamptz NOT NULL DEFAULT now(),
  valid_until timestamptz NOT NULL,
  claimed_at timestamptz,
  sent_at timestamptz,
  CHECK (valid_until > approved_at),
  CHECK (sent_at IS NULL OR claimed_at IS NOT NULL)
);
ALTER TABLE public.ticket_email_outbound_authorizations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.ticket_email_outbound_authorizations FROM PUBLIC,anon,authenticated;
GRANT SELECT ON TABLE public.ticket_email_outbound_authorizations TO service_role;
-- Do NOT grant INSERT: approvals require a human-controlled DB procedure
-- after independently verifying the real TAKATAK master identity of Matt.
-- No API/automatic job is allowed to create an authorization.

CREATE OR REPLACE FUNCTION public.claim_ticket_email_outbound(
  _order_id uuid, _approved_by text, _recipient text
) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=''
AS $fn$
DECLARE v_order public.orders%ROWTYPE;
DECLARE v_approval public.ticket_email_outbound_authorizations%ROWTYPE;
BEGIN
  IF _order_id IS NULL OR _approved_by IS NULL OR _recipient IS NULL THEN RETURN false; END IF;
  SELECT * INTO v_order FROM public.orders WHERE id=_order_id FOR UPDATE;
  IF NOT FOUND OR v_order.status <> 'PAID' OR v_order.tickets_emailed_at IS NOT NULL
    OR v_order.customer_email IS DISTINCT FROM _recipient THEN RETURN false; END IF;
  SELECT * INTO v_approval FROM public.ticket_email_outbound_authorizations
  WHERE order_id=_order_id FOR UPDATE;
  IF NOT FOUND OR v_approval.approved_by IS DISTINCT FROM _approved_by
    OR v_approval.approved_recipient IS DISTINCT FROM _recipient
    OR v_approval.approved_at > now() OR v_approval.valid_until <= now()
    OR v_approval.claimed_at IS NOT NULL OR v_approval.sent_at IS NOT NULL
  THEN RETURN false; END IF;
  UPDATE public.ticket_email_outbound_authorizations
    SET claimed_at=now() WHERE order_id=_order_id;
  RETURN true;
END;
$fn$;

CREATE OR REPLACE FUNCTION public.record_ticket_email_outbound_receipt(
  _order_id uuid, _approved_by text
) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=''
AS $fn$
DECLARE v_order public.orders%ROWTYPE;
DECLARE v_approval public.ticket_email_outbound_authorizations%ROWTYPE;
BEGIN
  IF _order_id IS NULL OR _approved_by IS NULL THEN RETURN false; END IF;
  SELECT * INTO v_order FROM public.orders WHERE id=_order_id FOR UPDATE;
  SELECT * INTO v_approval FROM public.ticket_email_outbound_authorizations
  WHERE order_id=_order_id FOR UPDATE;
  IF NOT FOUND OR v_order.id IS NULL OR v_order.status <> 'PAID'
    OR v_approval.approved_by IS DISTINCT FROM _approved_by
    OR v_approval.claimed_at IS NULL OR v_approval.sent_at IS NOT NULL
    OR v_order.tickets_emailed_at IS NOT NULL THEN RETURN false; END IF;
  UPDATE public.orders SET tickets_emailed_at=now() WHERE id=_order_id;
  UPDATE public.ticket_email_outbound_authorizations
    SET sent_at=now() WHERE order_id=_order_id;
  RETURN true;
END;
$fn$;
REVOKE EXECUTE ON FUNCTION public.claim_ticket_email_outbound(uuid,text,text)
  FROM PUBLIC,anon,authenticated;
REVOKE EXECUTE ON FUNCTION public.record_ticket_email_outbound_receipt(uuid,text)
  FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.claim_ticket_email_outbound(uuid,text,text)
  TO service_role;
GRANT EXECUTE ON FUNCTION public.record_ticket_email_outbound_receipt(uuid,text)
  TO service_role;

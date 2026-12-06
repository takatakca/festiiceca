-- Isolated local PostgreSQL only. No SMTP network connections or real orders.
INSERT INTO public.orders(
 id,order_number,customer_email,customer_name,status,paid_at
) VALUES (
 '99999999-9999-4999-8999-999999999991',
 'FESTI-AUTH-001','recipient@example.ca','Synthetic User',
 'PAID',now()
);
INSERT INTO public.ticket_email_outbound_authorizations (
 order_id,approved_recipient,approved_by,approval_reason,valid_until
) VALUES (
 '99999999-9999-4999-8999-999999999991',
 'recipient@example.ca','matt-master-verified',
 'Owner explicitly approved this one synthetic delivery',
 now()+interval '20 minutes'
);
DO $$
DECLARE v_order_id uuid:='99999999-9999-4999-8999-999999999991';
BEGIN
 IF public.claim_ticket_email_outbound(v_order_id,'wrong-owner','recipient@example.ca')
    OR public.claim_ticket_email_outbound(v_order_id,'matt-master-verified','wrong@example.ca')
 THEN RAISE EXCEPTION 'wrong approval was accepted'; END IF;
 IF NOT public.claim_ticket_email_outbound(v_order_id,'matt-master-verified','recipient@example.ca')
 THEN RAISE EXCEPTION 'valid approved item could not be claimed'; END IF;
 IF public.claim_ticket_email_outbound(v_order_id,'matt-master-verified','recipient@example.ca')
 THEN RAISE EXCEPTION 'second delivery attempt was not blocked'; END IF;
 IF NOT public.record_ticket_email_outbound_receipt(v_order_id,'matt-master-verified')
 THEN RAISE EXCEPTION 'accepted delivery could not be marked'; END IF;
 IF (SELECT tickets_emailed_at FROM public.orders WHERE id=v_order_id) IS NULL
    OR (SELECT sent_at FROM public.ticket_email_outbound_authorizations WHERE order_id=v_order_id) IS NULL
 THEN RAISE EXCEPTION 'email receipt not durable'; END IF;
 IF public.record_ticket_email_outbound_receipt(v_order_id,'matt-master-verified')
 THEN RAISE EXCEPTION 'second mail receipt was accepted'; END IF;
 IF has_function_privilege('anon',
    'public.claim_ticket_email_outbound(uuid,text,text)','EXECUTE')
    OR has_function_privilege('authenticated',
    'public.record_ticket_email_outbound_receipt(uuid,text)','EXECUTE')
    OR has_table_privilege('authenticated',
    'public.ticket_email_outbound_authorizations','INSERT')
 THEN RAISE EXCEPTION 'owner mail approval privileges leaked'; END IF;
END $$;
SELECT 'smtp owner authorization is single-use and private' AS result;

-- FESTI-ICE: privacy-preserving operations counts, one restricted RPC.
-- Designed for the existing ticketing schema. Do NOT run on an unverified
-- hosted Supabase instance or a Coolify database lacking these tables/roles.
CREATE OR REPLACE FUNCTION public.operator_slot_attendance(_slot_ids uuid[])
RETURNS TABLE (
  slot_id uuid,
  issued bigint,
  admitted bigint,
  awaiting bigint
)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $report$
  SELECT ticket.time_slot_id,
         COUNT(*) FILTER (WHERE ticket.status::text IN ('VALID','USED')),
         COUNT(*) FILTER (WHERE ticket.status::text = 'USED'),
         COUNT(*) FILTER (WHERE ticket.status::text = 'VALID')
  FROM public.tickets ticket
  JOIN public.orders purchase ON purchase.id = ticket.order_id
  WHERE _slot_ids IS NOT NULL AND cardinality(_slot_ids) BETWEEN 1 AND 1000
    AND ticket.time_slot_id = ANY(_slot_ids)
    AND ticket.time_slot_id = purchase.time_slot_id
    AND purchase.status::text = 'PAID'
  GROUP BY ticket.time_slot_id;
$report$;
REVOKE EXECUTE ON FUNCTION public.operator_slot_attendance(uuid[])
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.operator_slot_attendance(uuid[])
  TO service_role;

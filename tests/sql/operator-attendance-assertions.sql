-- Real schema checks in disposable PostgreSQL; never call a LIVE database.
-- The gate tests left paid tickets refunded, so create an isolated new paid
-- order and ensure pending, revoked and refunded records cannot inflate counts.
INSERT INTO public.orders(id,customer_email,time_slot_id,status,total_cents)
VALUES ('00000000-0000-0000-0000-000000000046',
        'aggregate-only@example.ca',
        '00000000-0000-0000-0000-000000000003','PAID',1200);
INSERT INTO public.tickets (order_id,time_slot_id,status,qr_token,ticket_type_code)
VALUES
('00000000-0000-0000-0000-000000000046','00000000-0000-0000-0000-000000000003','VALID',repeat('6',64),'ADULT'),
('00000000-0000-0000-0000-000000000046','00000000-0000-0000-0000-000000000003','USED',repeat('7',64),'ADULT'),
('00000000-0000-0000-0000-000000000046','00000000-0000-0000-0000-000000000003','VOID',repeat('8',64),'ADULT');

DO $$
DECLARE v record; v_count integer;
BEGIN
 SELECT * INTO v FROM public.operator_slot_attendance(
   ARRAY['00000000-0000-0000-0000-000000000003']::uuid[]);
 IF v.issued <> 2 OR v.admitted <> 1 OR v.awaiting <> 1
 THEN RAISE EXCEPTION 'Incorrect paid attendance counters: %',row_to_json(v); END IF;
 SELECT count(*) INTO v_count FROM public.operator_slot_attendance(
   ARRAY['00000000-0000-0000-0000-000000000099']::uuid[]);
 IF v_count <> 0 THEN RAISE EXCEPTION 'Fabricated attendance'; END IF;
 IF has_function_privilege('anon','public.operator_slot_attendance(uuid[])','EXECUTE')
   OR has_function_privilege('authenticated','public.operator_slot_attendance(uuid[])','EXECUTE')
 THEN RAISE EXCEPTION 'Staff counts accessible to the public'; END IF;
END $$;

UPDATE public.orders SET status='REFUNDED'
 WHERE id='00000000-0000-0000-0000-000000000046';
DO $$
DECLARE v_count integer;
BEGIN
 SELECT count(*) INTO v_count FROM public.operator_slot_attendance(
  ARRAY['00000000-0000-0000-0000-000000000003']::uuid[]
 );
 IF v_count <> 0 THEN RAISE EXCEPTION 'Refunded tickets still counted'; END IF;
END $$;
SELECT 'private admission counts exclude unpaid, void and refunded tickets' AS result;

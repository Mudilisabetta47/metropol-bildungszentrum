DO $$
DECLARE
  policy_record RECORD;
BEGIN
  FOR policy_record IN
    SELECT tablename, policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND (qual LIKE '%is_staff%' OR with_check LIKE '%is_staff%')
      AND roles = ARRAY['public']::name[]
  LOOP
    EXECUTE format(
      'ALTER POLICY %I ON public.%I TO authenticated',
      policy_record.policyname,
      policy_record.tablename
    );
  END LOOP;
END $$;
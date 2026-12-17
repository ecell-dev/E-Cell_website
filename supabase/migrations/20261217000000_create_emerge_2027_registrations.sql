-- EMERGE'27 Individual Registration Table & Policies
-- Preserves existing emerge_registrations (team archive) and registrations tables untouched.

CREATE TABLE public.emerge_2027_registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  participant_name text NOT NULL,
  participant_email text NOT NULL,
  participant_phone text NOT NULL,
  college_name text,
  academic_year text,
  branch text,
  utr_number text NOT NULL,
  screenshot_url text NOT NULL,
  registration_fee integer NOT NULL DEFAULT 99,
  currency text NOT NULL DEFAULT 'INR',
  payment_status text NOT NULL DEFAULT 'pending',
  registration_status text NOT NULL DEFAULT 'submitted',

  CONSTRAINT emerge_2027_registrations_name_check
    CHECK (char_length(trim(participant_name)) > 0),
  CONSTRAINT emerge_2027_registrations_email_check
    CHECK (participant_email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  CONSTRAINT emerge_2027_registrations_phone_check
    CHECK (participant_phone ~ '^[6-9][0-9]{9}$'),
  CONSTRAINT emerge_2027_registrations_year_check
    CHECK (academic_year IS NULL OR academic_year IN ('1st Year', '2nd Year', '3rd Year', '4th Year', 'Other')),
  CONSTRAINT emerge_2027_registrations_utr_check
    CHECK (char_length(trim(utr_number)) >= 6),
  CONSTRAINT emerge_2027_registrations_fee_check
    CHECK (registration_fee = 99),
  CONSTRAINT emerge_2027_registrations_currency_check
    CHECK (currency = 'INR'),
  CONSTRAINT emerge_2027_registrations_payment_status_check
    CHECK (payment_status IN ('pending', 'verified', 'rejected')),
  CONSTRAINT emerge_2027_registrations_registration_status_check
    CHECK (registration_status IN ('submitted', 'confirmed', 'cancelled')),
  CONSTRAINT emerge_2027_registrations_phone_unique
    UNIQUE (participant_phone),
  CONSTRAINT emerge_2027_registrations_utr_unique
    UNIQUE (utr_number)
);

-- Duplicate email protection (case-insensitive) & operational indexes
CREATE UNIQUE INDEX idx_emerge_2027_registrations_email_unique
  ON public.emerge_2027_registrations (lower(trim(participant_email)));

CREATE INDEX idx_emerge_2027_registrations_user_id
  ON public.emerge_2027_registrations (user_id);

CREATE INDEX idx_emerge_2027_registrations_created_at
  ON public.emerge_2027_registrations (created_at DESC);

-- Enable Row-Level Security & least-privilege grants
ALTER TABLE public.emerge_2027_registrations ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.emerge_2027_registrations FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.emerge_2027_registrations TO service_role;
GRANT INSERT ON public.emerge_2027_registrations TO anon, authenticated;
GRANT SELECT ON public.emerge_2027_registrations TO authenticated;

CREATE POLICY "Allow anonymous EMERGE 2027 registration insert"
  ON public.emerge_2027_registrations
  FOR INSERT
  TO anon
  WITH CHECK (
    user_id IS NULL
    AND registration_fee = 99
    AND currency = 'INR'
    AND payment_status = 'pending'
    AND registration_status = 'submitted'
  );

CREATE POLICY "Allow authenticated EMERGE 2027 registration insert"
  ON public.emerge_2027_registrations
  FOR INSERT
  TO authenticated
  WITH CHECK (
    (user_id IS NULL OR (select auth.uid()) = user_id)
    AND registration_fee = 99
    AND currency = 'INR'
    AND payment_status = 'pending'
    AND registration_status = 'submitted'
  );

CREATE POLICY "Allow authenticated users to view own EMERGE 2027 registration"
  ON public.emerge_2027_registrations
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- RPC that inserts into emerge_2027_registrations and returns the DB-generated UUID
-- without granting public SELECT access on participant records.
CREATE OR REPLACE FUNCTION public.submit_emerge_2027_registration(
  p_participant_name text,
  p_participant_email text,
  p_participant_phone text,
  p_college_name text,
  p_academic_year text,
  p_branch text,
  p_utr_number text,
  p_screenshot_url text
)
RETURNS TABLE (id uuid, created_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_user_id uuid := auth.uid();
BEGIN
  RETURN QUERY
  INSERT INTO public.emerge_2027_registrations (
    user_id,
    participant_name,
    participant_email,
    participant_phone,
    college_name,
    academic_year,
    branch,
    utr_number,
    screenshot_url,
    registration_fee,
    currency,
    payment_status,
    registration_status
  )
  VALUES (
    v_user_id,
    trim(p_participant_name),
    lower(trim(p_participant_email)),
    trim(p_participant_phone),
    NULLIF(trim(coalesce(p_college_name, '')), ''),
    NULLIF(trim(coalesce(p_academic_year, '')), ''),
    NULLIF(trim(coalesce(p_branch, '')), ''),
    trim(p_utr_number),
    trim(p_screenshot_url),
    99,
    'INR',
    'pending',
    'submitted'
  )
  RETURNING emerge_2027_registrations.id, emerge_2027_registrations.created_at;
END;
$$;

REVOKE ALL ON FUNCTION public.submit_emerge_2027_registration(text, text, text, text, text, text, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_emerge_2027_registration(text, text, text, text, text, text, text, text) TO anon, authenticated;

-- Allow scoped INSERT-only uploads to private payment-proofs bucket for EMERGE'27
CREATE POLICY "Allow EMERGE 2027 screenshot upload to payment-proofs"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    bucket_id = 'payment-proofs'
    AND name ~ '^emerge-2027/[0-9a-fA-F-]{36}\.(png|jpe?g)$'
  );

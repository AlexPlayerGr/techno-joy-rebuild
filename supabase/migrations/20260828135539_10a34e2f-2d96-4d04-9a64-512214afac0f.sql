CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  service text NOT NULL,
  area text NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  description text,
  status text NOT NULL DEFAULT 'new'
);

GRANT INSERT ON public.quote_requests TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.quote_requests TO authenticated;
GRANT ALL ON public.quote_requests TO service_role;

ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a quote request"
ON public.quote_requests
FOR INSERT
TO anon
WITH CHECK (true);

CREATE POLICY "Authenticated users can read quote requests"
ON public.quote_requests
FOR SELECT
TO authenticated
USING (true);
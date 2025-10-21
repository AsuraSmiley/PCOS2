-- Create contestants table
CREATE TABLE IF NOT EXISTS public.contestants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  talent TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (but allow public access for registration)
ALTER TABLE public.contestants ENABLE ROW LEVEL SECURITY;

-- Allow anyone to view contestants
CREATE POLICY "Anyone can view contestants"
  ON public.contestants
  FOR SELECT
  USING (true);

-- Allow anyone to register as a contestant
CREATE POLICY "Anyone can register as contestant"
  ON public.contestants
  FOR INSERT
  WITH CHECK (true);

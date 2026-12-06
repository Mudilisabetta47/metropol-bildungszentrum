CREATE TABLE public.seo_search_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_url TEXT NOT NULL,
  site_url TEXT NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  clicks INTEGER NOT NULL,
  impressions INTEGER NOT NULL,
  ctr DOUBLE PRECISION NOT NULL,
  average_position DOUBLE PRECISION NOT NULL,
  top_queries JSONB NOT NULL DEFAULT '[]'::jsonb,
  top_pages JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.seo_search_snapshots TO authenticated;
GRANT ALL ON public.seo_search_snapshots TO service_role;

ALTER TABLE public.seo_search_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Staff can read search snapshots"
ON public.seo_search_snapshots
FOR SELECT
TO authenticated
USING (public.is_staff(auth.uid()));

ALTER TABLE public.seo_crawl_results
  ADD COLUMN IF NOT EXISTS canonical_url TEXT,
  ADD COLUMN IF NOT EXISTS meta_title TEXT,
  ADD COLUMN IF NOT EXISTS meta_robots TEXT,
  ADD COLUMN IF NOT EXISTS seo_issues TEXT[] NOT NULL DEFAULT '{}';
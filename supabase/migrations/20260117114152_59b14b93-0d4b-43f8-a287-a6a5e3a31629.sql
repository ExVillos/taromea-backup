-- Create CMS categories table
CREATE TABLE public.cms_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name jsonb NOT NULL DEFAULT '{}',
  description jsonb DEFAULT '{}',
  icon text,
  display_order integer DEFAULT 0,
  parent_id uuid REFERENCES public.cms_categories(id) ON DELETE SET NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create CMS tags table
CREATE TABLE public.cms_tags (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name jsonb NOT NULL DEFAULT '{}',
  color text DEFAULT '#8B5CF6',
  created_at timestamptz DEFAULT now()
);

-- Create CMS content table
CREATE TABLE public.cms_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  content_type text NOT NULL,
  title jsonb NOT NULL DEFAULT '{}',
  excerpt jsonb DEFAULT '{}',
  content jsonb DEFAULT '{}',
  featured_image text,
  seo_title jsonb DEFAULT '{}',
  seo_description jsonb DEFAULT '{}',
  category_id uuid REFERENCES public.cms_categories(id) ON DELETE SET NULL,
  author_id uuid,
  related_mentor_id text,
  related_spread_id uuid REFERENCES public.custom_spreads(id) ON DELETE SET NULL,
  status text DEFAULT 'draft',
  published_at timestamptz,
  scheduled_for timestamptz,
  view_count integer DEFAULT 0,
  created_by uuid NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create CMS content tags join table
CREATE TABLE public.cms_content_tags (
  content_id uuid REFERENCES public.cms_content(id) ON DELETE CASCADE,
  tag_id uuid REFERENCES public.cms_tags(id) ON DELETE CASCADE,
  PRIMARY KEY (content_id, tag_id)
);

-- Create CMS content versions table
CREATE TABLE public.cms_content_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_id uuid REFERENCES public.cms_content(id) ON DELETE CASCADE,
  version_number integer NOT NULL,
  title jsonb NOT NULL,
  excerpt jsonb,
  content jsonb,
  change_summary text,
  created_by uuid NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(content_id, version_number)
);

-- Enable RLS on all tables
ALTER TABLE public.cms_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_content_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_content_versions ENABLE ROW LEVEL SECURITY;

-- CMS Categories policies
CREATE POLICY "Anyone can read active categories"
  ON public.cms_categories FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage categories"
  ON public.cms_categories FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- CMS Tags policies
CREATE POLICY "Anyone can read tags"
  ON public.cms_tags FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage tags"
  ON public.cms_tags FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- CMS Content policies
CREATE POLICY "Anyone can read published content"
  ON public.cms_content FOR SELECT
  USING (status = 'published' AND (published_at IS NULL OR published_at <= now()));

CREATE POLICY "Admins can read all content"
  ON public.cms_content FOR SELECT
  USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage content"
  ON public.cms_content FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- CMS Content Tags policies
CREATE POLICY "Anyone can read content tags"
  ON public.cms_content_tags FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage content tags"
  ON public.cms_content_tags FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- CMS Content Versions policies
CREATE POLICY "Admins can read versions"
  ON public.cms_content_versions FOR SELECT
  USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage versions"
  ON public.cms_content_versions FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- Create trigger for updated_at on cms_categories
CREATE TRIGGER update_cms_categories_updated_at
  BEFORE UPDATE ON public.cms_categories
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create trigger for updated_at on cms_content
CREATE TRIGGER update_cms_content_updated_at
  BEFORE UPDATE ON public.cms_content
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
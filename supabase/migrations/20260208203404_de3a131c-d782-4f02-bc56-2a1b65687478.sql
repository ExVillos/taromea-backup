DROP POLICY IF EXISTS "Anyone can read public app settings" ON public.app_settings;

CREATE POLICY "Anyone can read public app settings"
ON public.app_settings
FOR SELECT
USING (key = ANY (ARRAY[
  'app_version', 'maintenance_mode', 'app_name', 'contact_email',
  'support_email', 'app_description',
  'privacy_policy_pl', 'privacy_policy_en', 'privacy_policy_de',
  'privacy_policy_fr', 'privacy_policy_es', 'privacy_policy_it',
  'privacy_policy_pt', 'privacy_policy_nl', 'privacy_policy_ru',
  'privacy_policy_uk', 'privacy_policy_sv', 'privacy_policy_no'
]));
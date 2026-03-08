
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
  'privacy_policy_uk', 'privacy_policy_sv', 'privacy_policy_no',
  'about_app_pl', 'about_app_en', 'about_app_de',
  'about_app_fr', 'about_app_es', 'about_app_it',
  'about_app_pt', 'about_app_nl', 'about_app_ru',
  'about_app_uk', 'about_app_sv', 'about_app_no',
  'terms_of_service_pl', 'terms_of_service_en', 'terms_of_service_de',
  'terms_of_service_fr', 'terms_of_service_es', 'terms_of_service_it',
  'terms_of_service_pt', 'terms_of_service_nl', 'terms_of_service_ru',
  'terms_of_service_uk', 'terms_of_service_sv', 'terms_of_service_no'
]));

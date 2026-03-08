
-- Add privacy_show_birth_place column
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS privacy_show_birth_place boolean NOT NULL DEFAULT false;

-- Add bio column
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS bio text DEFAULT NULL;

-- Add privacy_show_bio column
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS privacy_show_bio boolean NOT NULL DEFAULT false;

-- Update get_public_profile function to include birth_place and bio respecting privacy settings
CREATE OR REPLACE FUNCTION public.get_public_profile(target_user_id uuid)
 RETURNS json
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  result JSON;
  profile_record RECORD;
  user_email TEXT;
  zodiac TEXT;
  birth_month INT;
  birth_day INT;
BEGIN
  -- Fetch profile
  SELECT user_id, display_name, avatar_url, avatar_type, created_at,
         birth_date, birth_place, gender, bio,
         privacy_show_email, privacy_show_birth_date, privacy_show_gender,
         privacy_show_zodiac, privacy_show_birth_place, privacy_show_bio
  INTO profile_record
  FROM public.profiles
  WHERE profiles.user_id = target_user_id;

  IF NOT FOUND THEN
    RETURN NULL;
  END IF;

  -- Fetch email from auth.users if privacy allows
  user_email := NULL;
  IF profile_record.privacy_show_email = true THEN
    SELECT email INTO user_email FROM auth.users WHERE id = target_user_id;
  END IF;

  -- Calculate zodiac sign if privacy allows and birth_date exists
  zodiac := NULL;
  IF profile_record.privacy_show_zodiac = true AND profile_record.birth_date IS NOT NULL THEN
    birth_month := EXTRACT(MONTH FROM profile_record.birth_date);
    birth_day := EXTRACT(DAY FROM profile_record.birth_date);
    
    zodiac := CASE
      WHEN (birth_month = 3 AND birth_day >= 21) OR (birth_month = 4 AND birth_day <= 19) THEN 'aries'
      WHEN (birth_month = 4 AND birth_day >= 20) OR (birth_month = 5 AND birth_day <= 20) THEN 'taurus'
      WHEN (birth_month = 5 AND birth_day >= 21) OR (birth_month = 6 AND birth_day <= 20) THEN 'gemini'
      WHEN (birth_month = 6 AND birth_day >= 21) OR (birth_month = 7 AND birth_day <= 22) THEN 'cancer'
      WHEN (birth_month = 7 AND birth_day >= 23) OR (birth_month = 8 AND birth_day <= 22) THEN 'leo'
      WHEN (birth_month = 8 AND birth_day >= 23) OR (birth_month = 9 AND birth_day <= 22) THEN 'virgo'
      WHEN (birth_month = 9 AND birth_day >= 23) OR (birth_month = 10 AND birth_day <= 22) THEN 'libra'
      WHEN (birth_month = 10 AND birth_day >= 23) OR (birth_month = 11 AND birth_day <= 21) THEN 'scorpio'
      WHEN (birth_month = 11 AND birth_day >= 22) OR (birth_month = 12 AND birth_day <= 21) THEN 'sagittarius'
      WHEN (birth_month = 12 AND birth_day >= 22) OR (birth_month = 1 AND birth_day <= 19) THEN 'capricorn'
      WHEN (birth_month = 1 AND birth_day >= 20) OR (birth_month = 2 AND birth_day <= 18) THEN 'aquarius'
      WHEN (birth_month = 2 AND birth_day >= 19) OR (birth_month = 3 AND birth_day <= 20) THEN 'pisces'
    END;
  END IF;

  -- Build result JSON respecting privacy settings
  result := json_build_object(
    'user_id', profile_record.user_id,
    'display_name', profile_record.display_name,
    'avatar_url', profile_record.avatar_url,
    'avatar_type', profile_record.avatar_type,
    'created_at', profile_record.created_at,
    'email', user_email,
    'birth_date', CASE WHEN profile_record.privacy_show_birth_date = true THEN profile_record.birth_date ELSE NULL END,
    'gender', CASE WHEN profile_record.privacy_show_gender = true THEN profile_record.gender ELSE NULL END,
    'zodiac_sign', zodiac,
    'birth_place', CASE WHEN profile_record.privacy_show_birth_place = true THEN profile_record.birth_place ELSE NULL END,
    'bio', CASE WHEN profile_record.privacy_show_bio = true THEN profile_record.bio ELSE NULL END
  );

  RETURN result;
END;
$function$;

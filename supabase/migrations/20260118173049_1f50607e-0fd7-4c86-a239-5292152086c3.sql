-- Update notify_user_booking_status function to get mentor name from profiles table
CREATE OR REPLACE FUNCTION public.notify_user_booking_status()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  mentor_name TEXT;
  notification_title TEXT;
  notification_desc TEXT;
  mentor_user_id UUID;
BEGIN
  -- Only trigger on status change
  IF OLD.status = NEW.status THEN
    RETURN NEW;
  END IF;

  -- Get mentor's user_id
  SELECT mp.user_id INTO mentor_user_id
  FROM public.mentor_profiles mp
  WHERE mp.id = NEW.mentor_id;

  -- Get mentor display name from profiles table
  SELECT p.display_name INTO mentor_name
  FROM public.profiles p
  WHERE p.user_id = mentor_user_id;

  -- Set notification based on new status
  CASE NEW.status
    WHEN 'confirmed' THEN
      notification_title := 'Rezerwacja potwierdzona';
      notification_desc := COALESCE(mentor_name, 'Mentor') || ' potwierdził(a) Twoją rezerwację';
    WHEN 'cancelled' THEN
      notification_title := 'Rezerwacja anulowana';
      notification_desc := 'Rezerwacja u ' || COALESCE(mentor_name, 'Mentora') || ' została anulowana';
    WHEN 'completed' THEN
      notification_title := 'Sesja zakończona';
      notification_desc := 'Twoja sesja z ' || COALESCE(mentor_name, 'Mentorem') || ' została zakończona. Oceń mentora!';
    ELSE
      RETURN NEW;
  END CASE;

  -- Create notification for user
  INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
  VALUES (
    NEW.user_id,
    'booking_' || NEW.status,
    notification_title,
    notification_desc,
    jsonb_build_object(
      'booking_id', NEW.id,
      'mentor_id', NEW.mentor_id,
      'scheduled_at', NEW.scheduled_at
    )
  );

  RETURN NEW;
END;
$function$;

-- Update notify_user_on_mentor_message function (already using profiles, but ensure it's correct)
CREATE OR REPLACE FUNCTION public.notify_user_on_mentor_message()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  conv_record RECORD;
  mentor_name TEXT;
BEGIN
  -- Get conversation details
  SELECT * INTO conv_record
  FROM public.mentor_conversations
  WHERE id = NEW.conversation_id;
  
  -- Only notify if message is from mentor (not from the user themselves)
  IF NEW.sender_id = conv_record.mentor_id THEN
    -- Get mentor display name from profiles
    SELECT COALESCE(display_name, 'Mentor') INTO mentor_name
    FROM public.profiles
    WHERE user_id = NEW.sender_id;
    
    -- Create notification for the user
    INSERT INTO public.user_notifications (user_id, type, title, description, metadata)
    VALUES (
      conv_record.user_id,
      'mentor_reply',
      'Nowa wiadomość od mentora',
      CONCAT(COALESCE(mentor_name, 'Mentor'), ' odpowiedział/a na Twoją wiadomość'),
      jsonb_build_object(
        'conversation_id', NEW.conversation_id,
        'message_id', NEW.id,
        'mentor_id', conv_record.mentor_id
      )
    );
  END IF;
  
  RETURN NEW;
END;
$function$;
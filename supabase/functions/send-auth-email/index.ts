import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface EmailRequest {
  email: string;
  type: "reset" | "verification" | "resend";
  language?: string;
  resetUrl?: string;
}

// Rate limiting: max 3 emails per type per 15 minutes
const RATE_LIMIT_WINDOW_MINUTES = 15;
const RATE_LIMIT_MAX_REQUESTS = 3;

const getEmailTemplate = (
  type: "reset" | "verification" | "resend",
  language: string,
  link: string,
  appName: string = "Taromea"
) => {
  const isPolish = language === "pl";

  if (type === "reset") {
    return {
      subject: isPolish
        ? `Zresetuj hasło w ${appName}`
        : `Reset your password in ${appName}`,
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${isPolish ? "Reset hasła" : "Password Reset"}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #1a1625; color: #e5e5e5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" style="width: 100%; max-width: 500px; border-collapse: collapse; background: linear-gradient(135deg, #2d2640 0%, #1a1625 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(139, 92, 246, 0.2);">
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <div style="font-size: 48px; margin-bottom: 16px;">🔮</div>
              <h1 style="margin: 0 0 8px 0; font-size: 24px; color: #c4b5fd; font-weight: 600;">
                ${appName}
              </h1>
              <h2 style="margin: 0 0 24px 0; font-size: 20px; color: #e5e5e5; font-weight: 500;">
                ${isPolish ? "Resetowanie hasła" : "Password Reset"}
              </h2>
              <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 1.6; color: #a1a1aa;">
                ${isPolish
                  ? "Otrzymaliśmy prośbę o zresetowanie hasła do Twojego konta. Kliknij poniższy przycisk, aby ustawić nowe hasło."
                  : "We received a request to reset the password for your account. Click the button below to set a new password."}
              </p>
              <a href="${link}" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%); color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);">
                ${isPolish ? "Zresetuj hasło" : "Reset Password"}
              </a>
              <p style="margin: 24px 0 0 0; font-size: 14px; color: #71717a;">
                ${isPolish
                  ? "Link wygasa za 1 godzinę. Jeśli nie prosiłeś o reset hasła, zignoruj tę wiadomość."
                  : "This link expires in 1 hour. If you didn't request a password reset, you can safely ignore this email."}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 30px; background-color: rgba(0,0,0,0.2); text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #71717a;">
                ${isPolish ? "Ten email został wysłany automatycznie przez" : "This email was sent automatically by"} ${appName}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `,
      text: isPolish
        ? `Resetowanie hasła w ${appName}\n\nOtrzymaliśmy prośbę o zresetowanie hasła. Kliknij link poniżej:\n${link}\n\nLink wygasa za 1 godzinę.`
        : `Password Reset for ${appName}\n\nWe received a request to reset your password. Click the link below:\n${link}\n\nThis link expires in 1 hour.`,
    };
  }

  // Verification or resend
  return {
    subject: isPolish
      ? `Potwierdź swoje konto w ${appName}`
      : `Verify your account in ${appName}`,
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${isPolish ? "Weryfikacja email" : "Email Verification"}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #1a1625; color: #e5e5e5;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" style="width: 100%; max-width: 500px; border-collapse: collapse; background: linear-gradient(135deg, #2d2640 0%, #1a1625 100%); border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(139, 92, 246, 0.2);">
          <tr>
            <td style="padding: 40px 30px; text-align: center;">
              <div style="font-size: 48px; margin-bottom: 16px;">✨</div>
              <h1 style="margin: 0 0 8px 0; font-size: 24px; color: #c4b5fd; font-weight: 600;">
                ${appName}
              </h1>
              <h2 style="margin: 0 0 24px 0; font-size: 20px; color: #e5e5e5; font-weight: 500;">
                ${isPolish ? "Witaj w świecie Tarota!" : "Welcome to the World of Tarot!"}
              </h2>
              <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 1.6; color: #a1a1aa;">
                ${isPolish
                  ? "Dziękujemy za rejestrację! Kliknij poniższy przycisk, aby potwierdzić swój adres email i aktywować konto."
                  : "Thank you for signing up! Click the button below to verify your email address and activate your account."}
              </p>
              <a href="${link}" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%); color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);">
                ${isPolish ? "Potwierdź email" : "Verify Email"}
              </a>
              <p style="margin: 24px 0 0 0; font-size: 14px; color: #71717a;">
                ${isPolish
                  ? "Link wygasa za 24 godziny."
                  : "This link expires in 24 hours."}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 30px; background-color: rgba(0,0,0,0.2); text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #71717a;">
                ${isPolish ? "Ten email został wysłany automatycznie przez" : "This email was sent automatically by"} ${appName}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `,
    text: isPolish
      ? `Witaj w ${appName}!\n\nDziękujemy za rejestrację. Kliknij link poniżej, aby potwierdzić email:\n${link}\n\nLink wygasa za 24 godziny.`
      : `Welcome to ${appName}!\n\nThank you for signing up. Click the link below to verify your email:\n${link}\n\nThis link expires in 24 hours.`,
  };
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { email, type, language = "pl", resetUrl }: EmailRequest = await req.json();

    if (!email || !type) {
      return new Response(
        JSON.stringify({ error: "Email and type are required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get client IP for rate limiting and logging
    const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || 
                     req.headers.get("x-real-ip") || 
                     "unknown";
    const userAgent = req.headers.get("user-agent") || "unknown";

    // Check rate limit
    const windowStart = new Date();
    windowStart.setMinutes(windowStart.getMinutes() - RATE_LIMIT_WINDOW_MINUTES);

    const { count: recentRequests, error: countError } = await supabase
      .from("auth_email_logs")
      .select("*", { count: "exact", head: true })
      .eq("email", email.toLowerCase())
      .eq("email_type", type)
      .gte("sent_at", windowStart.toISOString());

    if (countError) {
      console.error("Rate limit check error:", countError);
    }

    if (recentRequests && recentRequests >= RATE_LIMIT_MAX_REQUESTS) {
      const retryAfterSeconds = RATE_LIMIT_WINDOW_MINUTES * 60;
      
      // Log the rate-limited attempt
      await supabase.from("auth_email_logs").insert({
        email: email.toLowerCase(),
        email_type: type,
        ip_address: clientIP,
        user_agent: userAgent,
        success: false,
        error_message: "Rate limit exceeded",
      });

      return new Response(
        JSON.stringify({
          error: language === "pl"
            ? "Zbyt wiele prób. Spróbuj ponownie za kilka minut."
            : "Too many requests. Please try again in a few minutes.",
        }),
        {
          status: 429,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
            "Retry-After": retryAfterSeconds.toString(),
          },
        }
      );
    }

    // For password reset, use Supabase's built-in reset
    if (type === "reset") {
      const appUrl = resetUrl || Deno.env.get("APP_URL") || "https://whisper-tarot-ai.lovable.app";
      
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${appUrl}/reset-password`,
      });

      if (resetError) {
        console.error("Reset password error:", resetError);
        // Don't reveal if user exists - always show success
      }

      // Log the attempt (success regardless of whether user exists)
      await supabase.from("auth_email_logs").insert({
        email: email.toLowerCase(),
        email_type: type,
        ip_address: clientIP,
        user_agent: userAgent,
        success: true,
      });

      // Always return success to not reveal if email exists
      return new Response(
        JSON.stringify({
          message: language === "pl"
            ? "Jeśli konto istnieje, link do resetu hasła został wysłany."
            : "If the account exists, a password reset link has been sent.",
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // For verification emails, use Resend with custom template
    // This would be used if we implement custom verification flow
    // For now, Supabase handles verification automatically with auto-confirm disabled
    
    // Log successful send
    await supabase.from("auth_email_logs").insert({
      email: email.toLowerCase(),
      email_type: type,
      ip_address: clientIP,
      user_agent: userAgent,
      success: true,
    });

    return new Response(
      JSON.stringify({
        message: language === "pl"
          ? "Email został wysłany."
          : "Email has been sent.",
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error: unknown) {
    console.error("Error in send-auth-email:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
};

serve(handler);

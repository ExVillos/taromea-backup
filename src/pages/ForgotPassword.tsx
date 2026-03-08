import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft, Mail, Sparkles, Moon, Star, CheckCircle } from 'lucide-react';
import { z } from 'zod';

const emailSchema = z.string().email();

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate email
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setError(t('forgot.invalidEmail'));
      return;
    }

    setLoading(true);

    try {
      // Call edge function for rate limiting and logging
      const { error: fnError } = await supabase.functions.invoke('send-auth-email', {
        body: {
          email: email.toLowerCase(),
          type: 'reset',
          language,
          resetUrl: window.location.origin,
        },
      });

      if (fnError) {
        console.error('Edge function error:', fnError);
        // Still show success to not reveal if account exists
      }

      // Always show success message to prevent user enumeration
      setEmailSent(true);
      
    } catch (err) {
      console.error('Error sending reset email:', err);
      // Still show success to not reveal if account exists
      setEmailSent(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-primary/5 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-10"
        >
          <Sparkles className="h-8 w-8 text-primary/30" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          className="absolute top-40 right-20"
        >
          <Moon className="h-10 w-10 text-primary/20" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, delay: 2 }}
          className="absolute bottom-32 left-1/4"
        >
          <Star className="h-6 w-6 text-primary/25" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="bg-card/80 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-primary/10">
          {/* Back button */}
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">{t('forgot.backToLogin')}</span>
          </Link>

          {!emailSent ? (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  {t('forgot.title')}
                </h1>
                <p className="text-muted-foreground text-sm">
                  {t('forgot.subtitle')}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground">
                    {t('forgot.email')}
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError(null);
                    }}
                    placeholder="email@example.com"
                    className="bg-background/50 border-border/50 focus:border-primary"
                    disabled={loading}
                  />
                  {error && (
                    <p className="text-destructive text-sm" role="alert" aria-live="polite">{error}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={loading || !email}
                >
                  {loading ? t('forgot.sending') : t('forgot.send')}
                </Button>
              </form>
            </>
          ) : (
            /* Success state */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">
                {t('forgot.success')}
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                {t('forgot.successMessage')}
              </p>
              <Button
                variant="outline"
                onClick={() => navigate('/auth')}
                className="w-full"
              >
                {t('forgot.backToLogin')}
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
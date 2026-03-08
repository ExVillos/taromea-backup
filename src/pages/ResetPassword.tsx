import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { Lock, Eye, EyeOff, Sparkles, Moon, Star, CheckCircle, XCircle, Check, X } from 'lucide-react';
import { calculatePasswordStrength, getStrengthLevel } from '@/utils/passwordStrength';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tokenError, setTokenError] = useState(false);
  
  const navigate = useNavigate();
  const { t } = useLanguage();

  // Check for valid recovery session on mount
  useEffect(() => {
    const checkSession = async () => {
      // Check URL hash for recovery token
      const hashParams = new URLSearchParams(window.location.hash.substring(1));
      const accessToken = hashParams.get('access_token');
      const type = hashParams.get('type');

      if (type === 'recovery' && accessToken) {
        // Supabase will automatically handle the session
        const { data, error } = await supabase.auth.getSession();
        if (error || !data.session) {
          setTokenError(true);
        }
      } else {
        // Check if we have an active session from the recovery flow
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          // No valid session, might be direct access or expired token
          // We'll allow the form but show error on submit if no session
        }
      }
    };

    checkSession();

    // Listen for password recovery events
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        // User has valid recovery session
        setTokenError(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const passwordRequirements = [
    { label: t('reset.reqMinLength'), test: (p: string) => p.length >= 6 },
    { label: t('reset.reqMaxLength'), test: (p: string) => p.length <= 20 },
    { label: t('reset.reqUppercase'), test: (p: string) => /[A-Z]/.test(p) },
    { label: t('reset.reqDigit'), test: (p: string) => /[0-9]/.test(p) },
    { label: t('reset.reqSpecial'), test: (p: string) => /[!@#$%^&*(),.?":{}|<>]/.test(p) }
  ];

  const validatePassword = (): boolean => {
    return passwordRequirements.every(req => req.test(password));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validatePassword()) {
      return;
    }

    if (password !== confirmPassword) {
      setError(t('reset.passwordMismatch'));
      return;
    }

    setLoading(true);

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password: password
      });

      if (updateError) {
        if (updateError.message.includes('session') || updateError.message.includes('token')) {
          setTokenError(true);
        } else {
          setError(updateError.message);
        }
        return;
      }

      setSuccess(true);
      
      // Sign out after password change to force re-login with new password
      await supabase.auth.signOut();
      
    } catch (err) {
      console.error('Error resetting password:', err);
      setError(t('reset.unexpectedError'));
    } finally {
      setLoading(false);
    }
  };

  const allRequirementsMet = validatePassword();
  const passwordsMatch = password === confirmPassword && confirmPassword.length > 0;
  const strength = calculatePasswordStrength(password);
  const strengthLevel = getStrengthLevel(strength);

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
          {tokenError ? (
            /* Token error state */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                <XCircle className="h-8 w-8 text-destructive" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">
                {t('reset.tokenError')}
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                {t('reset.tokenErrorDesc')}
              </p>
              <Button
                onClick={() => navigate('/forgot-password')}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {t('reset.requestNew')}
              </Button>
            </motion.div>
          ) : success ? (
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
                {t('reset.success')}
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                {t('reset.successMessage')}
              </p>
              <Button
                onClick={() => navigate('/auth')}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {t('reset.goToLogin')}
              </Button>
            </motion.div>
          ) : (
            <>
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Lock className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  {t('reset.title')}
                </h1>
                <p className="text-muted-foreground text-sm">
                  {t('reset.subtitle')}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* New Password */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground">
                    {t('reset.newPassword')}
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError(null);
                      }}
                      className="bg-background/50 border-border/50 focus:border-primary pr-10"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Strength Bar */}
                {password.length > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          strengthLevel === 'weak' ? 'bg-destructive' :
                          strengthLevel === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${strength}%` }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${
                      strengthLevel === 'weak' ? 'text-destructive' :
                      strengthLevel === 'medium' ? 'text-yellow-500' : 'text-green-500'
                    }`}>
                      {strengthLevel === 'weak' ? t('auth.weak') :
                       strengthLevel === 'medium' ? t('auth.medium') : t('auth.strong')}
                    </span>
                  </div>
                )}

                {/* Password Requirements */}
                <div className="space-y-2">
                  {passwordRequirements.map((req, index) => {
                    const met = req.test(password);
                    return (
                      <div
                        key={index}
                        className={`flex items-center gap-2 text-sm ${
                          met ? 'text-green-500' : 'text-muted-foreground'
                        }`}
                      >
                        {met ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                        {req.label}
                      </div>
                    );
                  })}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-foreground">
                    {t('reset.confirmPassword')}
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setError(null);
                      }}
                      className="bg-background/50 border-border/50 focus:border-primary pr-10"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  
                  {/* Password match indicator */}
                  {confirmPassword && (
                    <div className={`flex items-center gap-2 text-sm ${
                      passwordsMatch ? 'text-green-500' : 'text-destructive'
                    }`} role="alert" aria-live="polite">
                      {passwordsMatch ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                      {passwordsMatch ? t('auth.passwordsMatch') : t('reset.passwordMismatch')}
                    </div>
                  )}
                </div>

                {error && (
                  <p className="text-destructive text-sm" role="alert" aria-live="polite">{error}</p>
                )}

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={loading || !allRequirementsMet || !passwordsMatch || strengthLevel === 'weak'}
                >
                  {loading ? t('reset.submitting') : t('reset.submit')}
                </Button>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
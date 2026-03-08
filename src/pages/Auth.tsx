import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { enableTesterMode } from '@/hooks/useAuth';
import { lovable } from '@/integrations/lovable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles, Moon, Star, Eye, EyeOff, Check, X, Mail, Lock, AlertCircle, CheckCircle2, Loader2, FlaskConical } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { z } from 'zod';
import { calculatePasswordStrength, getStrengthLevel } from '@/utils/passwordStrength';

const emailSchema = z.string().email();

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLanguage();

  // Helper to clear stale Supabase localStorage keys
  const clearSupabaseLocalStorage = () => {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith('sb-') || key.includes('supabase'))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
  };

  // Check if user is already logged in
  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const queryParams = new URLSearchParams(window.location.search);

    

    // Cross-domain fallback: if tokens are present in URL, explicitly set session and then clean URL.
    const accessToken = hashParams.get('access_token') || queryParams.get('access_token');
    const refreshToken = hashParams.get('refresh_token') || queryParams.get('refresh_token');

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      
      
      if (event === 'SIGNED_IN' && session?.user) {
        // Handle cross-domain OAuth callback
        // If user started OAuth on a different domain (e.g., taromea.com) but callback returned to taromea.lovable.app
        const intendedDomain = sessionStorage.getItem('oauth_intended_domain');
        if (intendedDomain && window.location.origin !== intendedDomain) {
          // IMPORTANT: session is bound to current origin's storage.
          // To move it across origins, pass tokens via URL hash (never sent to server).
          // Target page will call setSession() and immediately clean the URL.
          sessionStorage.removeItem('oauth_intended_domain');
          const target = new URL('/auth', intendedDomain);
          target.hash = new URLSearchParams({
            access_token: session.access_token,
            refresh_token: session.refresh_token,
            token_type: 'bearer',
            expires_in: String(session.expires_in ?? ''),
          }).toString();
          
          window.location.replace(target.toString());
          return;
        }
        sessionStorage.removeItem('oauth_intended_domain');
        
        navigate('/', { replace: true });
      }
      
      // Handle case where OAuth callback returned without tokens (BYOK issue)
      if (event === 'INITIAL_SESSION' && !session) {
        const intendedDomain = sessionStorage.getItem('oauth_intended_domain');
        if (intendedDomain) {
          
          // Clear it to prevent infinite loops
          sessionStorage.removeItem('oauth_intended_domain');
        }
      }
    });

    const bootstrap = async () => {
      // If tokens are present, set the session first (prevents race conditions and makes the flow deterministic).
      if (accessToken && refreshToken) {
        try {
          
          const { data, error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) {
            console.error('setSession error:', error);
          }

          // Clean URL so tokens are not left in history.
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch (err) {
          console.error('setSession exception:', err);
        }
      }

      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      

      // IMPORTANT: Do NOT clear localStorage just because there's no session.
      // This can break OAuth finalization flows that rely on temporary auth state.
      if (sessionError) {
        clearSupabaseLocalStorage();
        return;
      }

      if (!session) {
        return;
      }

      const { data: { user }, error: userError } = await supabase.auth.getUser();

      if (user && !userError) {
        navigate('/', { replace: true });
      } else {
        clearSupabaseLocalStorage();
        await supabase.auth.signOut();
      }
    };

    bootstrap();
    return () => subscription.unsubscribe();
  }, [navigate]);

  // Using global t() from LanguageContext

  const passwordRequirements = useMemo(() => [
    { key: 'minLength', label: t('auth.reqMinLength'), test: (p: string) => p.length >= 6 },
    { key: 'maxLength', label: t('auth.reqMaxLength'), test: (p: string) => p.length <= 20 },
    { key: 'uppercase', label: t('auth.reqUppercase'), test: (p: string) => /[A-Z]/.test(p) },
    { key: 'digit', label: t('auth.reqDigit'), test: (p: string) => /[0-9]/.test(p) },
    { key: 'special', label: t('auth.reqSpecial'), test: (p: string) => /[!@#$%^&*(),.?":{}|<>]/.test(p) }
  ], [t]);

  // Real-time validation
  const emailValid = useMemo(() => emailSchema.safeParse(email).success, [email]);
  const passwordValid = useMemo(() => passwordRequirements.every(req => req.test(password)), [password, passwordRequirements]);
  const passwordsMatch = useMemo(() => password === confirmPassword && confirmPassword.length > 0, [password, confirmPassword]);
  
  // Calculate password strength using real complexity scoring
  const passwordStrength = useMemo(() => calculatePasswordStrength(password), [password]);

  const getPasswordStrengthColor = () => {
    const level = getStrengthLevel(passwordStrength);
    if (level === 'weak') return 'bg-destructive';
    if (level === 'medium') return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthLabel = () => {
    const level = getStrengthLevel(passwordStrength);
    if (level === 'weak') return t('auth.weak');
    if (level === 'medium') return t('auth.medium');
    return t('auth.strong');
  };

  const canSubmit = useMemo(() => {
    if (isLogin) {
      return email.length > 0 && password.length >= 6;
    }
    return emailValid && passwordValid && passwordsMatch && getStrengthLevel(passwordStrength) !== 'weak';
  }, [isLogin, email, emailValid, password, passwordValid, passwordsMatch, passwordStrength]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    
    if (!canSubmit) return;
    
    setLoading(true);

    try {
      if (isLogin) {
        // If "Remember me" is unchecked, sign out after browser close by using session storage
        if (!rememberMe) {
          // Clear any existing persistent session first
          await supabase.auth.signOut();
        }
        
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        
        if (error) {
          toast({
            title: t('auth.invalidCredentials'),
            variant: 'destructive'
          });
        } else {
          // Store remember me preference in localStorage
          // This will persist across browser restarts and be checked by useAuth
          localStorage.setItem('taromea_remember_me', rememberMe ? 'true' : 'false');
          
          // Set session-only flag so useAuth doesn't immediately sign out
          // sessionStorage persists during browser session but clears on close
          if (!rememberMe) {
            sessionStorage.setItem('taromea_session_only', 'true');
          } else {
            sessionStorage.removeItem('taromea_session_only');
          }
          
          toast({
            title: t('auth.loginSuccess'),
            description: t('auth.welcomeBack'),
          });
        }
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        
        if (error) {
          toast({
            title: t('auth.error'),
            description: t('auth.signupGenericError'),
            variant: 'destructive'
          });
        } else {
          toast({
            title: t('auth.signupSuccess'),
            description: t('auth.accountCreated'),
          });
          setIsLogin(true);
          setEmail('');
          setPassword('');
          setConfirmPassword('');
          setFormSubmitted(false);
        }
      }
    } catch {
      toast({
        title: t('auth.error'),
        description: t('auth.unexpectedError'),
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      // Store the domain where user initiated OAuth (for cross-domain redirect handling)
      // This helps when OAuth callback returns to a different domain (e.g., taromea.lovable.app instead of taromea.com)
      sessionStorage.setItem('oauth_intended_domain', window.location.origin);
      
      // Log current origin for debugging BYOK issues
      

      const redirectUri = new URL('/auth', window.location.origin).toString();
      
      const result = await lovable.auth.signInWithOAuth('google', {
        redirect_uri: redirectUri,
      });

      if (result.redirected) {
        return;
      }

      if (result.error) {
        sessionStorage.removeItem('oauth_intended_domain');
        
        toast({
          title: t('auth.googleError'),
          description: result.error.message,
          variant: 'destructive'
        });
      } else {
        sessionStorage.removeItem('oauth_intended_domain');
        
        // Success - navigate to home
        navigate('/', { replace: true });
      }
    } catch (err) {
      sessionStorage.removeItem('oauth_intended_domain');
      
      toast({
        title: t('auth.googleError'),
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormSubmitted(false);
    setEmailTouched(false);
    setPasswordTouched(false);
    setConfirmTouched(false);
    setPassword('');
    setConfirmPassword('');
  };

  // Auto-scroll to active input
  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (target && target.tagName === 'INPUT') {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
      }
    };

    document.addEventListener('focusin', handleFocus);
    return () => document.removeEventListener('focusin', handleFocus);
  }, []);

  const inputVariants = {
    focus: { scale: 1.01, transition: { duration: 0.2 } },
    blur: { scale: 1, transition: { duration: 0.2 } }
  };

  const showEmailError = !isLogin && (emailTouched || formSubmitted) && email.length > 0 && !emailValid;
  const showEmailSuccess = !isLogin && email.length > 0 && emailValid;

  return (
    <div className="relative min-h-[100dvh] flex items-start md:items-center justify-center p-4 pt-8 md:pt-4 overflow-y-auto">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 stars-bg opacity-30" />
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>

      {/* Floating icons */}
      <motion.div
        className="absolute top-20 left-10 text-gold/30 hidden md:block"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Moon className="w-12 h-12" />
      </motion.div>
      <motion.div
        className="absolute top-40 right-16 text-primary/40 hidden md:block"
        animate={{ y: [0, 15, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <Star className="w-8 h-8" />
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-20 text-gold/20 hidden md:block"
        animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <Sparkles className="w-10 h-10" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-card/90 backdrop-blur-xl border border-primary/20 rounded-2xl p-6 md:p-8 shadow-2xl shadow-primary/10">
          {/* Header */}
          <motion.div 
            className="text-center mb-6 md:mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold/20 to-primary/20 flex items-center justify-center border border-gold/30 shadow-lg shadow-gold/10"
            >
              <Sparkles className="w-8 h-8 text-gold" />
            </motion.div>
            <motion.h1 
              className="font-display text-2xl text-gold mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {t('auth.welcome')}
            </motion.h1>
            <motion.p 
              className="text-muted-foreground text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {t('auth.subtitle')}
            </motion.p>
          </motion.div>

          {/* Mode toggle tabs */}
          <motion.div 
            className="flex mb-6 bg-muted/30 rounded-lg p-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <button
              type="button"
              onClick={() => isLogin || toggleMode()}
              className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
                isLogin 
                  ? 'bg-card text-gold shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t('auth.login')}
            </button>
            <button
              type="button"
              onClick={() => !isLogin || toggleMode()}
              className={`flex-1 py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
                !isLogin 
                  ? 'bg-card text-gold shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t('auth.signup')}
            </button>
          </motion.div>

          {/* Form */}
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email field */}
            <motion.div 
              className="space-y-2"
              variants={inputVariants}
              whileFocus="focus"
            >
              <Label htmlFor="email" className="text-foreground/80 flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                {t('auth.email')}
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                  className={`bg-background/50 border transition-all duration-300 pr-10 focus-visible:ring-2 focus-visible:ring-offset-0 ${
                    showEmailError 
                      ? 'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30 focus-visible:shadow-[0_0_15px_hsl(var(--destructive)_/_0.2)]' 
                      : showEmailSuccess
                        ? 'border-green-500/50 focus-visible:border-green-500 focus-visible:ring-green-500/30 focus-visible:shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                        : 'border-border/50 focus-visible:border-gold/50 focus-visible:ring-gold/30 focus-visible:shadow-[0_0_20px_hsl(43_74%_49%_/_0.25)]'
                  }`}
                  disabled={loading}
                  placeholder="email@example.com"
                />
                <AnimatePresence mode="wait">
                  {showEmailSuccess && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="absolute right-3 inset-y-0 flex items-center"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </motion.div>
                  )}
                  {showEmailError && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="absolute right-3 inset-y-0 flex items-center"
                    >
                      <AlertCircle className="w-5 h-5 text-destructive" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <AnimatePresence>
                {showEmailError && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-destructive text-xs flex items-center gap-1"
                    role="alert"
                    aria-live="polite"
                  >
                    <X className="w-3 h-3" />
                    {t('auth.invalidEmail')}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Password field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground/80 flex items-center gap-2">
                <Lock className="w-4 h-4 text-muted-foreground" />
                {t('auth.password')}
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setPasswordTouched(true)}
                  className={`bg-background/50 border transition-all duration-300 pr-10 focus-visible:ring-2 focus-visible:ring-offset-0 ${
                    !isLogin && passwordTouched && !passwordValid
                      ? 'border-yellow-500/50 focus-visible:border-yellow-500 focus-visible:ring-yellow-500/30 focus-visible:shadow-[0_0_15px_rgba(234,179,8,0.2)]'
                      : !isLogin && passwordValid
                        ? 'border-green-500/50 focus-visible:border-green-500 focus-visible:ring-green-500/30 focus-visible:shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                        : 'border-border/50 focus-visible:border-gold/50 focus-visible:ring-gold/30 focus-visible:shadow-[0_0_20px_hsl(43_74%_49%_/_0.25)]'
                  }`}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength indicator - only for signup */}
              <AnimatePresence>
                {!isLogin && password.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                    animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                    exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2"
                  >
                    {/* Strength bar */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full ${getPasswordStrengthColor()} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${passwordStrength}%` }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      <span className={`text-xs font-medium ${
                        passwordStrength < 40 ? 'text-destructive' :
                        passwordStrength < 80 ? 'text-yellow-500' : 'text-green-500'
                      }`}>
                        {getPasswordStrengthLabel()}
                      </span>
                    </div>

                    {/* Requirements list */}
                    <ul className="grid grid-cols-1 gap-1">
                      {passwordRequirements.map((req) => {
                        const met = req.test(password);
                        return (
                          <motion.li
                            key={req.key}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`text-xs flex items-center gap-1.5 transition-colors duration-200 ${
                              met ? 'text-green-500' : 'text-muted-foreground'
                            }`}
                          >
                            <motion.span
                              initial={false}
                              animate={{ scale: met ? [1, 1.2, 1] : 1 }}
                              transition={{ duration: 0.2 }}
                            >
                              {met ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                            </motion.span>
                            {req.label}
                          </motion.li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Confirm password field - only for signup */}
            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.3 }}
                  className="space-y-2"
                >
                  <Label htmlFor="confirmPassword" className="text-foreground/80 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-muted-foreground" />
                    {t('auth.confirmPassword')}
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      onBlur={() => setConfirmTouched(true)}
                      className={`bg-background/50 border transition-all duration-300 pr-10 focus-visible:ring-2 focus-visible:ring-offset-0 ${
                        confirmTouched && confirmPassword.length > 0
                          ? passwordsMatch
                            ? 'border-green-500/50 focus-visible:border-green-500 focus-visible:ring-green-500/30 focus-visible:shadow-[0_0_15px_rgba(34,197,94,0.2)]'
                            : 'border-destructive/50 focus-visible:border-destructive focus-visible:ring-destructive/30 focus-visible:shadow-[0_0_15px_hsl(var(--destructive)_/_0.2)]'
                          : 'border-border/50 focus-visible:border-gold/50 focus-visible:ring-gold/30 focus-visible:shadow-[0_0_20px_hsl(43_74%_49%_/_0.25)]'
                      }`}
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password match indicator */}
                  <AnimatePresence>
                    {confirmPassword.length > 0 && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`text-xs flex items-center gap-1 ${
                          passwordsMatch ? 'text-green-500' : 'text-destructive'
                        }`}
                        role="alert"
                        aria-live="polite"
                      >
                        {passwordsMatch ? (
                          <>
                            <Check className="w-3 h-3" />
                            {t('auth.passwordsMatch')}
                          </>
                        ) : (
                          <>
                            <X className="w-3 h-3" />
                            {t('auth.passwordsMismatch')}
                          </>
                        )}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit button */}
            <motion.div
              whileHover={canSubmit && !loading ? { scale: 1.01 } : undefined}
              whileTap={canSubmit && !loading ? { scale: 0.99 } : undefined}
              transition={{ duration: 0.15 }}
              animate={{ scale: 1 }}
            >
              <Button
                type="submit"
                disabled={loading || !canSubmit}
                className={`w-full h-12 font-display tracking-wider transition-all duration-300 ${
                  canSubmit
                    ? 'bg-gradient-to-r from-gold-dark via-gold to-gold-light text-background hover:opacity-90 shadow-lg shadow-gold/20'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {isLogin ? t('auth.loggingIn') : t('auth.creatingAccount')}
                  </span>
                ) : (
                  isLogin ? t('auth.login') : t('auth.signup')
                )}
              </Button>
            </motion.div>

            {/* Remember me & Forgot password - login only */}
            <AnimatePresence>
              {isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember-me"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked === true)}
                      className="border-border/50 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
                    />
                    <label
                      htmlFor="remember-me"
                      className="text-sm text-muted-foreground cursor-pointer select-none hover:text-foreground transition-colors"
                    >
                      {t('auth.rememberMe')}
                    </label>
                  </div>
                  <a
                    href="/forgot-password"
                    className="text-sm text-muted-foreground hover:text-gold transition-colors"
                  >
                    {t('auth.forgotPassword')}
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Separator */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border/30" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-3 text-muted-foreground">
                  {t('auth.orContinueWith')}
                </span>
              </div>
            </div>

            {/* Google Sign In Button */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Button
                type="button"
                variant="outline"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full h-12 border-border/50 hover:bg-muted/50 hover:border-gold/30 transition-all gap-3"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                {t('auth.googleLogin')}
              </Button>
            </motion.div>

            {/* Tester login - visible for everyone */}
            <div>
              <div className="relative my-1">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-dashed border-muted-foreground/20" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-card px-2 text-muted-foreground/40">testowy</span>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  enableTesterMode();
                  navigate('/', { replace: true });
                }}
                disabled={loading}
                className="w-full h-10 border border-dashed border-muted-foreground/30 text-muted-foreground hover:text-foreground hover:border-muted-foreground/50 hover:bg-muted/30 transition-all gap-2 text-sm"
              >
                <FlaskConical className="w-4 h-4" />
                Dostęp testowy
              </Button>
            </div>

          </form>

        </div>
      </motion.div>
    </div>
  );
}

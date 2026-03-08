import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Check, X, Lock } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { calculatePasswordStrength, getStrengthLevel } from '@/utils/passwordStrength';

interface ChangePasswordViewProps {
  onBack: () => void;
}

interface PasswordRequirement {
  labelKey: string;
  test: (password: string) => boolean;
}

export function ChangePasswordView({ onBack }: ChangePasswordViewProps) {
  const { t } = useLanguage();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const requirements: PasswordRequirement[] = [
    { labelKey: 'profile.changePassword.minLength', test: (p) => p.length >= 6 },
    { labelKey: 'profile.changePassword.maxLength', test: (p) => p.length <= 20 },
    { labelKey: 'profile.changePassword.uppercase', test: (p) => /[A-Z]/.test(p) },
    { labelKey: 'profile.changePassword.digit', test: (p) => /[0-9]/.test(p) },
    { labelKey: 'profile.changePassword.special', test: (p) => /[!@#$%^&*(),.?":{}|<>]/.test(p) }
  ];

  const allRequirementsMet = requirements.every(req => req.test(newPassword));
  const passwordsMatch = newPassword === confirmPassword && confirmPassword.length > 0;
  const strength = calculatePasswordStrength(newPassword);
  const strengthLevel = getStrengthLevel(strength);
  const canSubmit = allRequirementsMet && passwordsMatch && strengthLevel !== 'weak' && !loading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!canSubmit) return;

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) throw error;

      toast.success(t('profile.changePassword.success'));
      setNewPassword('');
      setConfirmPassword('');
      onBack();
    } catch (err) {
      console.error('Error changing password:', err);
      toast.error(t('profile.changePassword.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-background"
    >
      <PageHeader title={t('profile.changePassword.title')} onBack={onBack} />

      <form onSubmit={handleSubmit} className="p-4 space-y-6">
        {/* New Password */}
        <div className="space-y-2">
          <Label htmlFor="new-password">{t('profile.changePassword.newPassword')}</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="new-password"
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="pl-10 pr-10"
              maxLength={20}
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

        {/* Password Strength Bar */}
        {newPassword.length > 0 && (
          <div className="space-y-1">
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
          </div>
        )}

        {/* Password Requirements */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{t('profile.changePassword.requirements')}</p>
          <ul className="space-y-1">
            {requirements.map((req, index) => {
              const met = req.test(newPassword);
              return (
                <li
                  key={index}
                  className={`flex items-center gap-2 text-sm ${
                    met ? 'text-green-500' : 'text-muted-foreground'
                  }`}
                >
                  {met ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <X className="h-4 w-4" />
                  )}
                  {t(req.labelKey)}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <Label htmlFor="confirm-password">{t('profile.changePassword.confirmPassword')}</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-10 pr-10"
              maxLength={20}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {confirmPassword.length > 0 && (
            <p className={`text-sm flex items-center gap-1 ${
              passwordsMatch ? 'text-green-500' : 'text-destructive'
            }`}>
              {passwordsMatch ? (
                <>
                  <Check className="h-4 w-4" />
                  {t('profile.changePassword.passwordsMatch')}
                </>
              ) : (
                <>
                  <X className="h-4 w-4" />
                  {t('profile.changePassword.passwordsNotMatch')}
                </>
              )}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={!canSubmit}
        >
          {loading ? '...' : t('profile.changePassword.changeButton')}
        </Button>
      </form>
    </motion.div>
  );
}

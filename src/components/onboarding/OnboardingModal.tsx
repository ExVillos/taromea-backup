import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProfile } from '@/hooks/useProfile';
import { differenceInYears, format } from 'date-fns';
import { CalendarIcon, Sparkles, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface OnboardingModalProps {
  open: boolean;
  onComplete: () => void;
}

type Gender = 'male' | 'female' | 'other' | 'prefer_not_to_say';

const months = [
  { value: '1', labelKey: 'months.january' },
  { value: '2', labelKey: 'months.february' },
  { value: '3', labelKey: 'months.march' },
  { value: '4', labelKey: 'months.april' },
  { value: '5', labelKey: 'months.may' },
  { value: '6', labelKey: 'months.june' },
  { value: '7', labelKey: 'months.july' },
  { value: '8', labelKey: 'months.august' },
  { value: '9', labelKey: 'months.september' },
  { value: '10', labelKey: 'months.october' },
  { value: '11', labelKey: 'months.november' },
  { value: '12', labelKey: 'months.december' }
];

export function OnboardingModal({ open, onComplete }: OnboardingModalProps) {
  const { t } = useLanguage();
  const { updateProfile } = useProfile();
  const [birthDay, setBirthDay] = useState<string>('');
  const [birthMonth, setBirthMonth] = useState<string>('');
  const [birthYear, setBirthYear] = useState<string>('');
  const [gender, setGender] = useState<Gender | undefined>(undefined);
  const [dateError, setDateError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNumericInput = (
    value: string,
    setter: (val: string) => void,
    maxLength: number
  ) => {
    const numericValue = value.replace(/[^0-9]/g, '');
    setter(numericValue.slice(0, maxLength));
  };

  const validateAndBuildDate = (): Date | null => {
    if (!birthDay || !birthMonth || !birthYear) {
      setDateError(null);
      return null;
    }

    const day = parseInt(birthDay, 10);
    const month = parseInt(birthMonth, 10) - 1;
    const year = parseInt(birthYear, 10);

    if (day < 1 || day > 31) {
      setDateError(t('onboarding.invalidDay'));
      return null;
    }

    if (year < 1900 || year > new Date().getFullYear()) {
      setDateError(t('onboarding.invalidYear'));
      return null;
    }

    const date = new Date(year, month, day);

    if (date.getDate() !== day || date.getMonth() !== month) {
      setDateError(t('onboarding.invalidDate'));
      return null;
    }

    const today = new Date();
    if (date > today) {
      setDateError(t('onboarding.futureDateError'));
      return null;
    }

    const age = differenceInYears(today, date);
    if (age < 13) {
      setDateError(t('onboarding.ageError'));
      return null;
    }

    setDateError(null);
    return date;
  };

  const handleSubmit = async () => {
    const birthDate = validateAndBuildDate();

    if ((birthDay || birthMonth || birthYear) && !birthDate) {
      return;
    }

    setIsSubmitting(true);

    try {
      const updates: Record<string, any> = {
        onboarding_completed: true
      };

      if (birthDate) {
        updates.birth_date = format(birthDate, 'yyyy-MM-dd');
      }

      if (gender) {
        updates.gender = gender;
      }

      const { error } = await updateProfile(updates);

      if (error) {
        toast.error(t('onboarding.error'));
      } else {
        if (birthDate || gender) {
          toast.success(t('onboarding.saved'));
        }
        onComplete();
      }
    } catch {
      toast.error(t('onboarding.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = async () => {
    setIsSubmitting(true);
    try {
      await updateProfile({ onboarding_completed: true });
      onComplete();
    } catch {
      toast.error(t('onboarding.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent
        className="sm:max-w-md border-gold/20 bg-card"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="mx-auto mb-4"
          >
            <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-gold" />
            </div>
          </motion.div>
          <DialogTitle className="text-2xl font-display text-gold">
            {t('onboarding.title')}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {t('onboarding.subtitle')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Birth Date */}
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-gold" />
              {t('onboarding.birthDate')}
            </Label>

            <div className="grid grid-cols-3 gap-2">
              {/* Day */}
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">
                  {t('onboarding.day')}
                </Label>
                <Input
                  type="text"
                  inputMode="numeric"
                  placeholder="DD"
                  value={birthDay}
                  onChange={(e) => handleNumericInput(e.target.value, setBirthDay, 2)}
                  className={cn(
                    "text-center border-gold/20",
                    dateError && "border-destructive"
                  )}
                />
              </div>

              {/* Month */}
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">
                  {t('onboarding.month')}
                </Label>
                <Select value={birthMonth} onValueChange={setBirthMonth}>
                  <SelectTrigger className={cn(
                    "border-gold/20",
                    dateError && "border-destructive"
                  )}>
                    <SelectValue placeholder={t('onboarding.month')} />
                  </SelectTrigger>
                  <SelectContent className="z-[100] bg-popover">
                    {months.map((month) => (
                      <SelectItem key={month.value} value={month.value}>
                        {t(month.labelKey)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Year */}
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">
                  {t('onboarding.year')}
                </Label>
                <Input
                  type="text"
                  inputMode="numeric"
                  placeholder="YYYY"
                  value={birthYear}
                  onChange={(e) => handleNumericInput(e.target.value, setBirthYear, 4)}
                  className={cn(
                    "text-center border-gold/20",
                    dateError && "border-destructive"
                  )}
                />
              </div>
            </div>

            {dateError && (
              <p className="text-xs text-destructive">{dateError}</p>
            )}

            <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-500">
                {t('onboarding.birthDateWarning')}
              </p>
            </div>
          </div>

          {/* Gender */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">{t('onboarding.gender')}</Label>
            <RadioGroup
              value={gender}
              onValueChange={(value) => setGender(value as Gender)}
              className="grid grid-cols-2 gap-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="female" id="female" />
                <Label htmlFor="female" className="text-sm cursor-pointer">
                  {t('onboarding.genderFemale')}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="male" id="male" />
                <Label htmlFor="male" className="text-sm cursor-pointer">
                  {t('onboarding.genderMale')}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="other" />
                <Label htmlFor="other" className="text-sm cursor-pointer">
                  {t('onboarding.genderOther')}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="prefer_not_to_say" id="prefer_not_to_say" />
                <Label htmlFor="prefer_not_to_say" className="text-sm cursor-pointer">
                  {t('onboarding.genderPreferNot')}
                </Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            onClick={handleSubmit}
            variant="mystical"
            disabled={isSubmitting || !!dateError}
            className="w-full"
          >
            {t('onboarding.startAdventure')}
          </Button>
          <Button
            onClick={handleSkip}
            variant="ghost"
            disabled={isSubmitting}
            className="w-full text-muted-foreground"
          >
            {t('onboarding.skipForNow')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

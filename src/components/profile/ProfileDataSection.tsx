import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Cake, User, Star, Lock, Loader2, MapPin, BookOpen, Camera, Shield, ChevronRight, Check } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { CityAutocomplete } from '@/components/profile/CityAutocomplete';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useProfile, type Gender } from '@/hooks/useProfile';
import { differenceInYears, format, Locale } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { getZodiacSign } from '@/utils/zodiacUtils';

const monthOptions = [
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

const dateLocales: Record<string, Locale> = {
  pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb
};

interface ProfileDataSectionProps {
  profile: ReturnType<typeof useProfile>['profile'];
  updateProfile: ReturnType<typeof useProfile>['updateProfile'];
  setBirthDate: ReturnType<typeof useProfile>['setBirthDate'];
  // New props for avatar, display name, privacy
  onChangeAvatar: () => void;
  onOpenPrivacy: () => void;
  displayNameInput: string;
  onDisplayNameChange: (value: string) => void;
  onSaveDisplayName: () => void;
  isCheckingUsername: boolean;
  usernameAvailable: boolean | null;
  displayNameError: string | null;
}

function SettingItemRow({ icon, title, description, onClick }: { icon: React.ReactNode; title: string; description?: string; onClick?: () => void }) {
  return (
    <motion.div
      whileHover={{ x: 2 }}
      onClick={onClick}
      className={cn(
        'flex items-center gap-4 p-4 rounded-xl',
        'bg-card/50 border border-gold/10',
        onClick && 'cursor-pointer hover:border-gold/30 hover:bg-card/80',
        'transition-all'
      )}
    >
      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
        {icon}
      </div>
      <div className="flex-1">
        <h4 className="font-display text-foreground text-sm">{title}</h4>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      {onClick && <ChevronRight className="w-5 h-5 text-muted-foreground" />}
    </motion.div>
  );
}

export function ProfileDataSection({ 
  profile, updateProfile, setBirthDate,
  onChangeAvatar, onOpenPrivacy,
  displayNameInput, onDisplayNameChange, onSaveDisplayName,
  isCheckingUsername, usernameAvailable, displayNameError
}: ProfileDataSectionProps) {
  const { language, t } = useLanguage();
  const [isUpdating, setIsUpdating] = useState(false);
  const [dateError, setDateError] = useState<string | null>(null);
  const [bioLength, setBioLength] = useState(profile?.bio?.length || 0);

  const dateLocale = dateLocales[language] || pl;

  // Parse existing birth date into day/month/year fields
  const existingDate = profile?.birth_date ? new Date(profile.birth_date) : null;
  const [birthDay, setBirthDay] = useState<string>(existingDate ? String(existingDate.getDate()) : '');
  const [birthMonth, setBirthMonth] = useState<string>(existingDate ? String(existingDate.getMonth() + 1) : '');
  const [birthYear, setBirthYear] = useState<string>(existingDate ? String(existingDate.getFullYear()) : '');

  // Sync state when profile loads
  const profileBirthDate = profile?.birth_date;
  useState(() => {
    if (profileBirthDate && !birthDay && !birthMonth && !birthYear) {
      const d = new Date(profileBirthDate);
      setBirthDay(String(d.getDate()));
      setBirthMonth(String(d.getMonth() + 1));
      setBirthYear(String(d.getFullYear()));
    }
  });

  const validateAndBuildDate = useCallback((): Date | null => {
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
  }, [birthDay, birthMonth, birthYear, t]);

  const handleSaveBirthDate = async () => {
    const date = validateAndBuildDate();
    if (!date) return;

    setIsUpdating(true);
    try {
      const result = await setBirthDate(date);
      if (result?.error) {
        toast.error(result.error);
      } else {
        toast.success(t('profile.privacy.saved'));
      }
    } catch {
      toast.error(t('profile.privacy.error'));
    } finally {
      setIsUpdating(false);
    }
  };

  const handleGenderChange = async (value: Gender) => {
    setIsUpdating(true);
    try {
      const { error } = await updateProfile({ gender: value });
      if (error) {
        toast.error(t('profile.privacy.error'));
      } else {
        toast.success(t('profile.privacy.saved'));
      }
    } catch {
      toast.error(t('profile.privacy.error'));
    } finally {
      setIsUpdating(false);
    }
  };

  const zodiacSign = profile?.birth_date ? getZodiacSign(profile.birth_date) : null;
  const birthDateLocked = profile?.birth_date_changed === true;

  const hasDateInput = birthDay && birthMonth && birthYear;
  const isDateChanged = existingDate
    ? birthDay !== String(existingDate.getDate()) ||
      birthMonth !== String(existingDate.getMonth() + 1) ||
      birthYear !== String(existingDate.getFullYear())
    : !!hasDateInput;

  return (
    <div className="space-y-3">
      <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
        {t('profile.privacy.yourData')}
      </label>

      {/* 1. Change Avatar */}
      <SettingItemRow
        icon={<Camera className="w-5 h-5" />}
        title={t('settings.changeAvatar')}
        description={t('settings.changeAvatarDesc')}
        onClick={onChangeAvatar}
      />

      {/* 2. Display Name */}
      <motion.div
        whileHover={{ x: 2 }}
        className="p-4 rounded-xl bg-card/50 border border-gold/10"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
            <User className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">{t('settings.displayName') || 'Wyświetlana nazwa'}</p>
          </div>
        </div>

        {profile?.username_changed ? (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <p className="text-sm text-amber-500 flex items-center gap-2">
              <Lock className="w-4 h-4 flex-shrink-0" />
              {t('settings.usernameChanged')}
            </p>
            <p className="text-sm text-foreground mt-2 font-medium">
              {profile.display_name}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                value={displayNameInput}
                onChange={(e) => onDisplayNameChange(e.target.value)}
                placeholder={t('settings.displayNamePlaceholder') || 'Jak mamy się do Ciebie zwracać?'}
                className={cn(
                  "bg-card/50 border-gold/20 focus:border-gold/50 flex-1",
                  displayNameError && "border-destructive",
                  usernameAvailable === false && "border-destructive",
                  usernameAvailable === true && "border-green-500"
                )}
                maxLength={30}
              />
              <Button
                onClick={onSaveDisplayName}
                variant="mystical"
                size="icon"
                disabled={isCheckingUsername || usernameAvailable === false || !!displayNameError}
              >
                {isCheckingUsername ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Check className="w-4 h-4" />
                )}
              </Button>
            </div>
            <div className="flex justify-between">
              <p className={cn(
                "text-xs",
                displayNameError ? "text-destructive" : 
                usernameAvailable === false ? "text-destructive" :
                usernameAvailable === true ? "text-green-500" : 
                "text-amber-500"
              )}>
                {displayNameError 
                  || (usernameAvailable === false && t('settings.usernameTaken'))
                  || (usernameAvailable === true && t('settings.usernameAvailable'))
                  || t('settings.usernameOnceWarning')}
              </p>
              <p className="text-xs text-muted-foreground">
                {displayNameInput.length}/30
              </p>
            </div>
          </div>
        )}
      </motion.div>

      {/* 3. Birth Date */}
      <motion.div
        whileHover={{ x: 2 }}
        className="p-4 rounded-xl bg-card/50 border border-gold/10"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
            <Cake className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">{t('profile.privacy.birthDate')}</p>
            {birthDateLocked && (
              <div className="flex items-center gap-2 mt-1">
                <p className="text-sm font-medium">
                  {profile?.birth_date 
                    ? format(new Date(profile.birth_date), 'PPP', { locale: dateLocale })
                    : t('profile.privacy.notSet')}
                </p>
                <span className="text-xs text-warning flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  {t('profile.privacy.cannotChange')}
                </span>
              </div>
            )}
          </div>
        </div>

        {!birthDateLocked && (
          <div className="space-y-2">
            <div className="grid grid-cols-3 gap-2">
              {/* Day */}
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">
                  {t('onboarding.day')}
                </Label>
                <Select value={birthDay} onValueChange={(v) => { setBirthDay(v); setDateError(null); }}>
                  <SelectTrigger className={cn("border-gold/20", dateError && "border-destructive")}>
                    <SelectValue placeholder="DD" />
                  </SelectTrigger>
                  <SelectContent className="z-[100] bg-popover max-h-60 overflow-y-auto">
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                      <SelectItem key={d} value={String(d)}>
                        {String(d).padStart(2, '0')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Month */}
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">
                  {t('onboarding.month')}
                </Label>
                <Select value={birthMonth} onValueChange={(v) => { setBirthMonth(v); setDateError(null); }}>
                  <SelectTrigger className={cn("border-gold/20", dateError && "border-destructive")}>
                    <SelectValue placeholder={t('onboarding.month')} />
                  </SelectTrigger>
                  <SelectContent className="z-[100] bg-popover">
                    {monthOptions.map((month) => (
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
                <Select value={birthYear} onValueChange={(v) => { setBirthYear(v); setDateError(null); }}>
                  <SelectTrigger className={cn("border-gold/20", dateError && "border-destructive")}>
                    <SelectValue placeholder="YYYY" />
                  </SelectTrigger>
                  <SelectContent className="z-[100] bg-popover max-h-60 overflow-y-auto">
                    {Array.from({ length: new Date().getFullYear() - 1900 + 1 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                      <SelectItem key={y} value={String(y)}>
                        {y}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {dateError && (
              <p className="text-xs text-destructive">{dateError}</p>
            )}

            {isDateChanged && hasDateInput && !dateError && (
              <Button
                onClick={handleSaveBirthDate}
                size="sm"
                variant="mystical"
                disabled={isUpdating}
                className="w-full mt-1"
              >
                {isUpdating && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                {t('profile.privacy.saved').replace('!', '') || 'Save'}
              </Button>
            )}

            {!birthDateLocked && profile?.birth_date && (
              <p className="text-xs text-destructive/80 mt-1 flex items-center gap-1">
                ⚠️ {t('settings.birthDateOnceWarning')}
              </p>
            )}
          </div>
        )}
      </motion.div>

      {/* 4. Zodiac Sign */}
      {zodiacSign && (
        <motion.div
          whileHover={{ x: 2 }}
          className="p-4 rounded-xl bg-card/50 border border-gold/10"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold text-lg">
              {zodiacSign.symbol}
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">{t('profile.privacy.zodiacSign')}</p>
              <p className="text-sm font-medium flex items-center gap-1.5">
                <Star className="w-4 h-4 text-gold" />
                {zodiacSign.name[language] || zodiacSign.name.en}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* 5. Birth Place / Residence */}
      <motion.div
        whileHover={{ x: 2 }}
        className="p-4 rounded-xl bg-card/50 border border-gold/10"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">{t('profile.birthPlace')}</p>
            <CityAutocomplete
              key={profile?.birth_place ?? 'empty'}
              defaultValue={profile?.birth_place || ''}
              placeholder={t('profile.birthPlacePlaceholder')}
              language={language}
              onSave={async (value) => {
                const result = await updateProfile({ birth_place: value || null } as any);
                if (result?.error) toast.error(t('profile.privacy.error'));
                else if (value) toast.success(t('profile.privacy.saved'));
              }}
              className="border-gold/20"
            />
            <p className="text-xs text-muted-foreground/60 mt-1">{t('profile.birthPlaceHint')}</p>
          </div>
        </div>
      </motion.div>

      {/* 6. Gender */}
      <motion.div
        whileHover={{ x: 2 }}
        className="p-4 rounded-xl bg-card/50 border border-gold/10"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
            <User className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">{t('profile.privacy.gender')}</p>
            <Select
              value={profile?.gender || ''}
              onValueChange={(value) => handleGenderChange(value as Gender)}
              disabled={isUpdating}
            >
              <SelectTrigger className="w-full bg-background/50 border-gold/20">
                <SelectValue placeholder={t('profile.privacy.notSet')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="female">{t('profile.privacy.genderFemale')}</SelectItem>
                <SelectItem value="male">{t('profile.privacy.genderMale')}</SelectItem>
                <SelectItem value="other">{t('profile.privacy.genderOther')}</SelectItem>
                <SelectItem value="prefer_not_to_say">{t('profile.privacy.genderPreferNot')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </motion.div>

      {/* 7. Bio / About me */}
      <motion.div
        whileHover={{ x: 2 }}
        className="p-4 rounded-xl bg-card/50 border border-gold/10"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">{t('profile.bio')}</p>
            <Textarea
              key={profile?.bio ?? 'empty-bio'}
              placeholder={t('profile.bioPlaceholder')}
              defaultValue={profile?.bio || ''}
              onChange={(e) => setBioLength(e.target.value.length)}
              onBlur={async (e) => {
                const value = e.target.value.trim();
                const result = await updateProfile({ bio: value || null } as any);
                if (result?.error) toast.error(t('profile.privacy.error'));
                else toast.success(t('profile.privacy.saved'));
              }}
              className="border-gold/20 resize-none min-h-[80px]"
              maxLength={500}
            />
            <div className="flex justify-between mt-1">
              <p className="text-xs text-muted-foreground/60">{t('profile.bioHint')}</p>
              <p className="text-xs text-muted-foreground/60">{bioLength} / 500</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 8. Privacy */}
      <SettingItemRow
        icon={<Shield className="w-5 h-5" />}
        title={t('settings.privacySettings')}
        description={t('settings.privacySettingsDesc')}
        onClick={onOpenPrivacy}
      />
    </div>
  );
}

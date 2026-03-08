import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { 
  Save,
  Shield,
  FileText,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { guides } from '@/data/guides';
import { spreads } from '@/data/spreads';
import { useAppSettings } from '@/hooks/useAppSettings';
import { useLanguage } from '@/contexts/LanguageContext';
import { PrivacyPolicyEditor } from './PrivacyPolicyEditor';
import { AboutAppEditor } from './AboutAppEditor';
import { TermsOfServiceEditor } from './TermsOfServiceEditor';

interface SystemSettingsViewProps {
  onBack: () => void;
}

export function SystemSettingsView({ onBack }: SystemSettingsViewProps) {
  const { t } = useLanguage();
  
  // System settings
  const [safetyModeEnabled, setSafetyModeEnabled] = useState(true);
  const [emergencySystemActive, setEmergencySystemActive] = useState(true);
  const [editAppVersion, setEditAppVersion] = useState('');
  
  // App settings hook
  const { settings: appSettings, updateSetting } = useAppSettings();
  
  const currentVersion = appSettings['app_version'] || '1.0.0';

  const handleSaveAppVersion = async () => {
    if (editAppVersion.trim()) {
      await updateSetting('app_version', editAppVersion.trim());
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.systemSettings.title')} onBack={onBack} />
      
      <div className="px-4 space-y-6">
        {/* App Version */}
        <div className="space-y-3">
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            {t('admin.systemSettings.appVersion')}
          </h3>
          <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
            <div className="flex gap-2">
              <Input
                value={editAppVersion || currentVersion}
                onChange={(e) => setEditAppVersion(e.target.value)}
                placeholder="np. 1.0.0"
                className="bg-transparent border-gold/20 focus:border-gold/50 flex-1"
              />
              <Button onClick={handleSaveAppVersion} variant="outline" size="sm" className="border-gold/30">
                <Save className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">{t('admin.systemSettings.currentVersion')}: {currentVersion}</p>
          </div>
        </div>

        {/* Emergency System */}
        <div className="space-y-3">
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            {t('admin.systemSettings.security')}
          </h3>
          
          <div className={cn('flex items-center gap-4 p-4 rounded-xl', 'bg-card/50 border border-gold/10')}>
            <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-destructive" />
            </div>
            <div className="flex-1">
              <h4 className="font-display text-foreground text-sm">{t('admin.systemSettings.emergencyAI')}</h4>
              <p className="text-xs text-muted-foreground mt-0.5">{t('admin.systemSettings.emergencyAIDesc')}</p>
            </div>
            <Switch checked={emergencySystemActive} onCheckedChange={setEmergencySystemActive} />
          </div>

          <div className={cn('flex items-center gap-4 p-4 rounded-xl', 'bg-card/50 border border-gold/10')}>
            <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-warning" />
            </div>
            <div className="flex-1">
              <h4 className="font-display text-foreground text-sm">{t('admin.systemSettings.safeMode')}</h4>
              <p className="text-xs text-muted-foreground mt-0.5">{t('admin.systemSettings.safeModeDesc')}</p>
            </div>
            <Switch checked={safetyModeEnabled} onCheckedChange={setSafetyModeEnabled} />
          </div>
        </div>

        {/* Privacy Policy */}
        <div className="space-y-3">
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            {t('admin.systemSettings.privacyPolicy')}
          </h3>
          <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h4 className="font-display text-foreground text-sm">{t('admin.systemSettings.privacyPolicy')}</h4>
                <p className="text-xs text-muted-foreground">{t('admin.systemSettings.privacyPolicyDesc')}</p>
              </div>
            </div>
            <PrivacyPolicyEditor />
          </div>
        </div>

        {/* About App */}
        <div className="space-y-3">
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            {t('admin.systemSettings.aboutApp')}
          </h3>
          <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h4 className="font-display text-foreground text-sm">{t('admin.systemSettings.aboutApp')}</h4>
                <p className="text-xs text-muted-foreground">{t('admin.systemSettings.aboutAppDesc')}</p>
              </div>
            </div>
            <AboutAppEditor />
          </div>
        </div>

        {/* Terms of Service */}
        <div className="space-y-3">
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            {t('admin.systemSettings.terms')}
          </h3>
          <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h4 className="font-display text-foreground text-sm">{t('admin.systemSettings.terms')}</h4>
                <p className="text-xs text-muted-foreground">{t('admin.systemSettings.termsDesc')}</p>
              </div>
            </div>
            <TermsOfServiceEditor />
          </div>
        </div>

        {/* System Info */}
        <div className="space-y-3">
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            {t('admin.systemSettings.systemInfo')}
          </h3>
          <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('admin.systemSettings.guidesCount')}</span>
              <span className="text-foreground">{guides.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('admin.systemSettings.spreadsCount')}</span>
              <span className="text-foreground">{spreads.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

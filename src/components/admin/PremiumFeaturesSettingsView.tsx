import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Crown, 
  Save, 
  RefreshCw,
  Sparkles,
  Users,
  MessageSquare,
  Calendar,
  BookOpen,
  Palette,
  GraduationCap,
  MessageCircleHeart,
  Layers,
  Star,
  Infinity
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePremiumFeatureSettings, FEATURE_LABELS, PremiumFeatureSetting } from '@/hooks/usePremiumFeatureSettings';
import { GuidePremiumSelector } from './GuidePremiumSelector';

interface PremiumFeaturesSettingsViewProps {
  onBack: () => void;
}

const FEATURE_ICONS: Record<string, React.ElementType> = {
  unlimited_spreads: Layers,
  ai_requests: Sparkles,
  all_guides: Users,
  full_follow_ups: MessageSquare,
  calendar_view: Calendar,
  unlimited_journal: BookOpen,
  all_lessons: GraduationCap,
  all_themes: Palette,
  theme_creator: Palette,
  mentor_chat: MessageCircleHeart,
  create_community_spreads: Layers,
  comment_spreads: MessageSquare,
  full_horoscope: Star,
  ai_card_message: Sparkles,
  advanced_spreads: Layers,
};

interface EditedSetting {
  is_premium: boolean;
  free_limit: string;
  premium_limit: string;
}

export function PremiumFeaturesSettingsView({ onBack }: PremiumFeaturesSettingsViewProps) {
  const { settings, isLoading, isSaving, fetchSettings, bulkUpdateSettings } = usePremiumFeatureSettings();
  const [editedSettings, setEditedSettings] = useState<Record<string, EditedSetting>>({});
  const [hasChanges, setHasChanges] = useState(false);

  // Initialize edited settings from fetched settings
  useEffect(() => {
    if (settings.length > 0) {
      const initial: Record<string, EditedSetting> = {};
      settings.forEach(s => {
        initial[s.feature_key] = {
          is_premium: s.is_premium,
          free_limit: s.free_limit?.toString() || '',
          premium_limit: s.premium_limit?.toString() || '',
        };
      });
      setEditedSettings(initial);
      setHasChanges(false);
    }
  }, [settings]);

  const handleTogglePremium = (featureKey: string, value: boolean) => {
    setEditedSettings(prev => ({
      ...prev,
      [featureKey]: { ...prev[featureKey], is_premium: value }
    }));
    setHasChanges(true);
  };

  const handleFreeLimitChange = (featureKey: string, value: string) => {
    setEditedSettings(prev => ({
      ...prev,
      [featureKey]: { ...prev[featureKey], free_limit: value }
    }));
    setHasChanges(true);
  };

  const handlePremiumLimitChange = (featureKey: string, value: string) => {
    setEditedSettings(prev => ({
      ...prev,
      [featureKey]: { ...prev[featureKey], premium_limit: value }
    }));
    setHasChanges(true);
  };

  const handleSaveAll = async () => {
    const updates = Object.entries(editedSettings).map(([feature_key, edited]) => ({
      feature_key,
      is_premium: edited.is_premium,
      free_limit: edited.free_limit === '' ? null : parseInt(edited.free_limit, 10) || null,
      premium_limit: edited.premium_limit === '' ? null : parseInt(edited.premium_limit, 10) || null,
    }));

    const success = await bulkUpdateSettings(updates);
    if (success) {
      setHasChanges(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pb-24">
        <PageHeader title="Funkcje Premium" onBack={onBack} />
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="Funkcje Premium" onBack={onBack} />

      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="px-4 space-y-4">
          {/* Header with save button */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Zarządzaj dostępem do funkcji dla użytkowników Free i Premium
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => fetchSettings()}
                variant="outline"
                size="sm"
                className="border-gold/20"
                disabled={isLoading}
              >
                <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
                Odśwież
              </Button>
              <Button
                onClick={handleSaveAll}
                size="sm"
                className="bg-gold text-background hover:bg-gold/90"
                disabled={!hasChanges || isSaving}
              >
                {isSaving ? (
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Zapisz zmiany
              </Button>
            </div>
          </div>

          {/* Guide Premium Selector */}
          <GuidePremiumSelector />

          {/* Feature cards */}
          <div className="space-y-3">
            {settings.filter(s => s.feature_key !== 'all_guides').map((setting, index) => {
              const edited = editedSettings[setting.feature_key];
              if (!edited) return null;

              const Icon = FEATURE_ICONS[setting.feature_key] || Sparkles;
              const labels = FEATURE_LABELS[setting.feature_key] || { 
                name: setting.feature_key, 
                description: setting.description || '' 
              };

              return (
                <motion.div
                  key={setting.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className={cn(
                    "p-4 rounded-xl border transition-all",
                    edited.is_premium 
                      ? "bg-gold/5 border-gold/20" 
                      : "bg-card/50 border-border"
                  )}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                      edited.is_premium ? "bg-gold/20 text-gold" : "bg-muted text-muted-foreground"
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-display text-sm text-foreground flex items-center gap-2">
                            {labels.name}
                            {edited.is_premium && <Crown className="w-3 h-3 text-gold" />}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {labels.description}
                          </p>
                        </div>
                        
                        {/* Premium toggle */}
                        <div className="flex items-center gap-2">
                          <Label htmlFor={`premium-${setting.feature_key}`} className="text-xs text-muted-foreground">
                            Premium
                          </Label>
                          <Switch
                            id={`premium-${setting.feature_key}`}
                            checked={edited.is_premium}
                            onCheckedChange={(value) => handleTogglePremium(setting.feature_key, value)}
                          />
                        </div>
                      </div>

                      {/* Limits */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <Label className="text-xs text-muted-foreground">Limit Free</Label>
                          <div className="relative">
                            <Input
                              type="number"
                              value={edited.free_limit}
                              onChange={(e) => handleFreeLimitChange(setting.feature_key, e.target.value)}
                              placeholder="Brak limitu"
                              className="h-8 text-sm bg-background/50 border-border/50"
                            />
                            {edited.free_limit === '' && (
                              <Infinity className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                            )}
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs text-muted-foreground">Limit Premium</Label>
                          <div className="relative">
                            <Input
                              type="number"
                              value={edited.premium_limit}
                              onChange={(e) => handlePremiumLimitChange(setting.feature_key, e.target.value)}
                              placeholder="Bez limitu"
                              className="h-8 text-sm bg-background/50 border-border/50"
                            />
                            {edited.premium_limit === '' && (
                              <Infinity className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gold pointer-events-none" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Info */}
          <div className="p-4 rounded-xl bg-muted/30 border border-border/50 mt-6">
            <p className="text-xs text-muted-foreground">
              <strong>Wskazówka:</strong> Puste pole limitu oznacza brak ograniczenia (∞). 
              Włączenie opcji "Premium" oznacza, że funkcja jest zablokowana dla użytkowników Free 
              (lub ograniczona do wartości "Limit Free").
            </p>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

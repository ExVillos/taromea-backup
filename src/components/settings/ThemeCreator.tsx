import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { themes, Theme, ThemeId } from '@/contexts/ThemeContext';
import { useSharedThemes, CreateSharedThemeData } from '@/hooks/useSharedThemes';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { Palette, Share2, Eye, Save, Sparkles } from 'lucide-react';

interface ThemeCreatorProps {
  onBack: () => void;
  onThemeCreated?: () => void;
}

type ColorKey = keyof Theme['colors'];

// Main color keys for simplified editor
const mainColorKeys: ColorKey[] = ['background', 'foreground', 'card', 'primary', 'gold', 'cosmicPurple'];

function hslToHex(hsl: string): string {
  const parts = hsl.split(' ').map(p => parseFloat(p));
  if (parts.length < 3) return '#000000';
  
  const [h, s, l] = parts;
  const sNorm = s / 100;
  const lNorm = l / 100;
  
  const c = (1 - Math.abs(2 * lNorm - 1)) * sNorm;
  const x = c * (1 - Math.abs((h / 60) % 2 - 1));
  const m = lNorm - c / 2;
  
  let r = 0, g = 0, b = 0;
  
  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }
  
  const toHex = (n: number) => Math.round((n + m) * 255).toString(16).padStart(2, '0');
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function hexToHsl(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '0 0% 0%';
  
  const r = parseInt(result[1], 16) / 255;
  const g = parseInt(result[2], 16) / 255;
  const b = parseInt(result[3], 16) / 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
      case g: h = ((b - r) / d + 2) * 60; break;
      case b: h = ((r - g) / d + 4) * 60; break;
    }
  }
  
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

export function ThemeCreator({ onBack, onThemeCreated }: ThemeCreatorProps) {
  const { t } = useLanguage();
  const { createTheme, loading } = useSharedThemes();
  const { toast } = useToast();
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [baseThemeId, setBaseThemeId] = useState<ThemeId>('midnight');
  const [colors, setColors] = useState<Theme['colors']>(themes[0].colors);
  const [isLight, setIsLight] = useState(false);
  const [isPublic, setIsPublic] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Initialize colors when base theme changes
  useEffect(() => {
    const baseTheme = themes.find(t => t.id === baseThemeId);
    if (baseTheme) {
      setColors({ ...baseTheme.colors });
      setIsLight(baseTheme.isLight);
    }
  }, [baseThemeId]);

  const handleColorChange = (key: ColorKey, hexValue: string) => {
    setColors(prev => ({
      ...prev,
      [key]: hexToHsl(hexValue)
    }));
  };

  const getColorLabel = (key: ColorKey): string => {
    const colorKeyMap: Record<string, string> = {
      background: 'themeCreator.color.background',
      foreground: 'themeCreator.color.foreground',
      card: 'themeCreator.color.card',
      primary: 'themeCreator.color.primary',
      gold: 'themeCreator.color.gold',
      cosmicPurple: 'themeCreator.color.cosmicPurple',
    };
    return t(colorKeyMap[key] || key);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      toast({
        title: t('common.error'),
        description: t('themeCreator.errorNoName'),
        variant: 'destructive'
      });
      return;
    }

    const themeData: CreateSharedThemeData = {
      name: name.trim(),
      description: description.trim() || undefined,
      colors,
      is_light: isLight,
      is_public: isPublic
    };

    const { error } = await createTheme(themeData);

    if (error) {
      toast({
        title: t('common.error'),
        description: error,
        variant: 'destructive'
      });
    } else {
      toast({
        title: t('common.saved'),
        description: t('themeCreator.success')
      });
      onThemeCreated?.();
      onBack();
    }
  };

  return (
    <div className="flex-1">
      <PageHeader 
        title={t('themeCreator.title')} 
        onBack={onBack} 
      />
      
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="px-4 space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
              {t('themeCreator.themeName')}
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('themeCreator.themeNamePlaceholder')}
              className="bg-card/50 border-gold/20"
              maxLength={50}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
              {t('themeCreator.description')}
            </label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('themeCreator.descriptionPlaceholder')}
              className="bg-card/50 border-gold/20 min-h-[80px]"
              maxLength={200}
            />
          </div>

          {/* Base Theme */}
          <div className="space-y-2">
            <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
              {t('themeCreator.basedOn')}
            </label>
            <Select value={baseThemeId} onValueChange={(v) => setBaseThemeId(v as ThemeId)}>
              <SelectTrigger className="bg-card/50 border-gold/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {themes.map(theme => (
                  <SelectItem key={theme.id} value={theme.id}>
                    {theme.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Colors */}
          <div className="space-y-3">
            <label className="text-xs font-display text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <Palette className="w-4 h-4" />
              {t('themeCreator.colors')}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {mainColorKeys.map(key => (
                <div 
                  key={key}
                  className="flex items-center gap-3 p-3 rounded-lg bg-card/50 border border-gold/10"
                >
                  <input
                    type="color"
                    value={hslToHex(colors[key])}
                    onChange={(e) => handleColorChange(key, e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer border-0"
                  />
                  <span className="text-sm text-foreground">
                    {getColorLabel(key)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="space-y-2">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="flex items-center gap-2 text-xs font-display text-gold uppercase tracking-wider"
            >
              <Eye className="w-4 h-4" />
              {t('themeCreator.preview')}
            </button>
            
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="rounded-xl overflow-hidden border border-gold/20"
                style={{ backgroundColor: `hsl(${colors.background})` }}
              >
                <div className="p-4 space-y-3">
                  <div 
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `hsl(${colors.card})` }}
                  >
                    <p style={{ color: `hsl(${colors.foreground})` }} className="text-sm font-display">
                      {t('themeCreator.sampleCard')}
                    </p>
                    <p style={{ color: `hsl(${colors.mutedForeground})` }} className="text-xs mt-1">
                      {t('themeCreator.descriptionText')}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <div 
                      className="px-3 py-1.5 rounded text-xs font-display"
                      style={{ 
                        backgroundColor: `hsl(${colors.gold})`,
                        color: `hsl(${colors.background})`
                      }}
                    >
                      {t('themeCreator.button')}
                    </div>
                    <div 
                      className="px-3 py-1.5 rounded text-xs font-display"
                      style={{ 
                        backgroundColor: `hsl(${colors.cosmicPurple})`,
                        color: `hsl(${colors.foreground})`
                      }}
                    >
                      {t('themeCreator.accent')}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Options */}
          <div className="space-y-3 pt-4 border-t border-gold/10">
            <div className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-gold/10">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-gold" />
                <span className="text-sm">{t('themeCreator.lightTheme')}</span>
              </div>
              <Switch checked={isLight} onCheckedChange={setIsLight} />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-gold/10">
              <div className="flex items-center gap-3">
                <Share2 className="w-5 h-5 text-gold" />
                <div>
                  <span className="text-sm">{t('themeCreator.sharePublicly')}</span>
                  <p className="text-xs text-muted-foreground">
                    {t('themeCreator.sharePubliclyDesc')}
                  </p>
                </div>
              </div>
              <Switch checked={isPublic} onCheckedChange={setIsPublic} />
            </div>
          </div>

          {/* Save Button */}
          <Button
            onClick={handleSave}
            disabled={loading || !name.trim()}
            variant="mystical"
            className="w-full"
          >
            <Save className="w-4 h-4 mr-2" />
            {loading ? t('themeCreator.saving') : t('themeCreator.saveTheme')}
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
}

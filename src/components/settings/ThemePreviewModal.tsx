import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SharedTheme } from '@/hooks/useSharedThemes';
import { useLanguage } from '@/contexts/LanguageContext';

interface ThemePreviewModalProps {
  theme: SharedTheme | null;
  isOpen: boolean;
  onClose: () => void;
  onApply: () => void;
}

export function ThemePreviewModal({ 
  theme, 
  isOpen, 
  onClose, 
  onApply 
}: ThemePreviewModalProps) {
  const { t } = useLanguage();
  const originalColorsRef = useRef<Record<string, string>>({});

  // Store original colors when modal opens
  useEffect(() => {
    if (isOpen && theme) {
      const root = document.documentElement;
      const colorVars = [
        '--background', '--foreground', '--card', '--card-foreground',
        '--primary', '--primary-foreground', '--secondary', '--secondary-foreground',
        '--muted', '--muted-foreground', '--accent', '--accent-foreground',
        '--border', '--gold', '--gold-light', '--gold-dark',
        '--cosmic-purple', '--cosmic-purple-light', '--cosmic-purple-dark',
        '--mystic-blue', '--mystic-blue-light'
      ];
      
      colorVars.forEach(varName => {
        originalColorsRef.current[varName] = root.style.getPropertyValue(varName) || 
          getComputedStyle(root).getPropertyValue(varName);
      });

      // Apply preview colors
      applyPreviewColors(theme.colors);
    }
    
    return () => {
      // Restore original colors when modal closes without applying
      if (!isOpen) {
        restoreOriginalColors();
      }
    };
  }, [isOpen, theme]);

  const applyPreviewColors = (colors: SharedTheme['colors']) => {
    const root = document.documentElement;
    root.style.setProperty('--background', colors.background);
    root.style.setProperty('--foreground', colors.foreground);
    root.style.setProperty('--card', colors.card);
    root.style.setProperty('--card-foreground', colors.cardForeground);
    root.style.setProperty('--primary', colors.primary);
    root.style.setProperty('--primary-foreground', colors.primaryForeground);
    root.style.setProperty('--secondary', colors.secondary);
    root.style.setProperty('--secondary-foreground', colors.secondaryForeground);
    root.style.setProperty('--muted', colors.muted);
    root.style.setProperty('--muted-foreground', colors.mutedForeground);
    root.style.setProperty('--accent', colors.accent);
    root.style.setProperty('--accent-foreground', colors.accentForeground);
    root.style.setProperty('--border', colors.border);
    root.style.setProperty('--gold', colors.gold);
    root.style.setProperty('--gold-light', colors.goldLight);
    root.style.setProperty('--gold-dark', colors.goldDark);
    root.style.setProperty('--cosmic-purple', colors.cosmicPurple);
    root.style.setProperty('--cosmic-purple-light', colors.cosmicPurpleLight);
    root.style.setProperty('--cosmic-purple-dark', colors.cosmicPurpleDark);
    root.style.setProperty('--mystic-blue', colors.mysticBlue);
    root.style.setProperty('--mystic-blue-light', colors.mysticBlueLight);
  };

  const restoreOriginalColors = () => {
    const root = document.documentElement;
    Object.entries(originalColorsRef.current).forEach(([varName, value]) => {
      root.style.setProperty(varName, value);
    });
  };

  const handleClose = () => {
    restoreOriginalColors();
    onClose();
  };

  const handleApply = () => {
    // Colors are already applied, just close
    onApply();
    onClose();
  };

  if (!theme) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-background border border-border rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" />
                <h3 className="font-display text-foreground">{t('themePreview.title')}</h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                className="h-8 w-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Preview content */}
            <div className="p-4 space-y-4">
              {/* Theme name */}
              <div className="text-center">
                <h4 className="font-display text-lg text-foreground">{theme.name}</h4>
                {theme.description && (
                  <p className="text-sm text-muted-foreground mt-1">{theme.description}</p>
                )}
              </div>

              {/* Sample UI elements */}
              <div className="space-y-3">
                {/* Sample text */}
                <div>
                  <h5 className="font-display text-foreground">{t('themePreview.sampleTitle')}</h5>
                  <p className="text-sm text-foreground mt-1">{t('themePreview.sampleText')}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t('themePreview.sampleMuted')}</p>
                </div>

                {/* Sample card */}
                <div className="p-3 bg-card rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                      <span className="text-background text-sm font-bold">★</span>
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">{t('themePreview.cardTitle')}</p>
                      <p className="text-xs text-muted-foreground">{t('themePreview.cardDescription')}</p>
                    </div>
                  </div>
                </div>

                {/* Color swatches */}
                <div className="flex gap-2 justify-center">
                  <div className="w-8 h-8 rounded-full bg-gold border-2 border-background" title="Gold" />
                  <div className="w-8 h-8 rounded-full bg-cosmic-purple border-2 border-background" title="Cosmic Purple" />
                  <div className="w-8 h-8 rounded-full bg-primary border-2 border-background" title="Primary" />
                  <div className="w-8 h-8 rounded-full bg-secondary border-2 border-background" title="Secondary" />
                  <div className="w-8 h-8 rounded-full bg-muted border-2 border-background" title="Muted" />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 p-4 border-t border-border">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleClose}
              >
                {t('themePreview.cancel')}
              </Button>
              <Button
                variant="mystical"
                className="flex-1"
                onClick={handleApply}
              >
                <Check className="w-4 h-4 mr-2" />
                {t('themePreview.apply')}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

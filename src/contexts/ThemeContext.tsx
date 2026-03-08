import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from 'react';
import { setThemeSyncCallback } from '@/hooks/useAuth';

export type ThemeId = 'midnight' | 'amethyst' | 'obsidian' | 'sage' | 'moonlight' | 'celestial';
export type FontSize = 'small' | 'medium' | 'large' | 'xlarge';

export interface Theme {
  id: ThemeId;
  name: string;
  colors: {
    background: string;
    foreground: string;
    card: string;
    cardForeground: string;
    primary: string;
    primaryForeground: string;
    secondary: string;
    secondaryForeground: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    accentForeground: string;
    border: string;
    gold: string;
    goldLight: string;
    goldDark: string;
    cosmicPurple: string;
    cosmicPurpleLight: string;
    cosmicPurpleDark: string;
    mysticBlue: string;
    mysticBlueLight: string;
  };
  isLight: boolean;
}

// Font size configurations
export const FONT_SIZES: Record<FontSize, { base: number; display: number }> = {
  small: { base: 15, display: 20 },
  medium: { base: 17, display: 22 },
  large: { base: 19, display: 26 },
  xlarge: { base: 21, display: 30 },
};

// Helper function to get translated accent color name
export const getAccentColorName = (colorId: string): string => {
  return `accent.${colorId}`;
};

// Helper function to get theme description translation key
export const getThemeDescriptionKey = (themeId: ThemeId): string => {
  return `theme.${themeId}.description`;
};

// Predefined accent colors
export const ACCENT_COLORS = [
  { id: 'gold', hsl: '43 74% 49%' },
  { id: 'rose', hsl: '350 80% 55%' },
  { id: 'emerald', hsl: '160 60% 45%' },
  { id: 'azure', hsl: '210 90% 55%' },
  { id: 'violet', hsl: '280 70% 55%' },
  { id: 'amber', hsl: '35 85% 50%' },
] as const;

export const themes: Theme[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    colors: {
      background: '240 20% 6%',
      foreground: '45 30% 90%',
      card: '240 15% 10%',
      cardForeground: '45 30% 90%',
      primary: '43 74% 49%',
      primaryForeground: '240 20% 6%',
      secondary: '263 60% 45%',
      secondaryForeground: '45 30% 95%',
      muted: '240 10% 18%',
      mutedForeground: '240 10% 60%',
      accent: '263 50% 35%',
      accentForeground: '45 30% 95%',
      border: '240 10% 20%',
      gold: '43 74% 49%',
      goldLight: '43 80% 65%',
      goldDark: '43 70% 35%',
      cosmicPurple: '263 60% 45%',
      cosmicPurpleLight: '263 70% 60%',
      cosmicPurpleDark: '263 50% 25%',
      mysticBlue: '220 70% 20%',
      mysticBlueLight: '220 60% 35%',
    },
    isLight: false,
  },
  {
    id: 'amethyst',
    name: 'Amethyst',
    colors: {
      background: '270 25% 8%',
      foreground: '280 20% 92%',
      card: '270 20% 12%',
      cardForeground: '280 20% 92%',
      primary: '280 65% 55%',
      primaryForeground: '270 25% 8%',
      secondary: '320 50% 45%',
      secondaryForeground: '280 20% 95%',
      muted: '270 15% 20%',
      mutedForeground: '270 15% 55%',
      accent: '320 45% 35%',
      accentForeground: '280 20% 95%',
      border: '270 15% 22%',
      gold: '280 65% 55%',
      goldLight: '280 70% 70%',
      goldDark: '280 60% 40%',
      cosmicPurple: '320 50% 45%',
      cosmicPurpleLight: '320 55% 60%',
      cosmicPurpleDark: '320 45% 30%',
      mysticBlue: '260 55% 25%',
      mysticBlueLight: '260 50% 40%',
    },
    isLight: false,
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    colors: {
      background: '0 0% 5%',
      foreground: '0 0% 90%',
      card: '0 0% 9%',
      cardForeground: '0 0% 90%',
      primary: '0 0% 75%',
      primaryForeground: '0 0% 5%',
      secondary: '210 10% 30%',
      secondaryForeground: '0 0% 95%',
      muted: '0 0% 15%',
      mutedForeground: '0 0% 55%',
      accent: '210 10% 25%',
      accentForeground: '0 0% 95%',
      border: '0 0% 18%',
      gold: '0 0% 75%',
      goldLight: '0 0% 85%',
      goldDark: '0 0% 55%',
      cosmicPurple: '210 15% 35%',
      cosmicPurpleLight: '210 15% 50%',
      cosmicPurpleDark: '210 15% 22%',
      mysticBlue: '210 25% 18%',
      mysticBlueLight: '210 20% 30%',
    },
    isLight: false,
  },
  {
    id: 'sage',
    name: 'Sage',
    colors: {
      background: '150 20% 8%',
      foreground: '100 15% 88%',
      card: '150 18% 12%',
      cardForeground: '100 15% 88%',
      primary: '140 45% 45%',
      primaryForeground: '150 20% 8%',
      secondary: '180 35% 35%',
      secondaryForeground: '100 15% 92%',
      muted: '150 12% 18%',
      mutedForeground: '150 10% 55%',
      accent: '180 30% 28%',
      accentForeground: '100 15% 92%',
      border: '150 12% 20%',
      gold: '140 45% 45%',
      goldLight: '140 50% 60%',
      goldDark: '140 40% 32%',
      cosmicPurple: '180 35% 35%',
      cosmicPurpleLight: '180 40% 50%',
      cosmicPurpleDark: '180 30% 22%',
      mysticBlue: '160 40% 18%',
      mysticBlueLight: '160 35% 30%',
    },
    isLight: false,
  },
  {
    id: 'moonlight',
    name: 'Moonlight',
    colors: {
      background: '240 15% 95%',
      foreground: '240 20% 15%',
      card: '240 12% 90%',
      cardForeground: '240 20% 15%',
      primary: '43 74% 45%',
      primaryForeground: '0 0% 100%',
      secondary: '263 45% 55%',
      secondaryForeground: '0 0% 100%',
      muted: '240 10% 85%',
      mutedForeground: '240 10% 45%',
      accent: '263 40% 45%',
      accentForeground: '0 0% 100%',
      border: '240 10% 80%',
      gold: '43 74% 45%',
      goldLight: '43 80% 60%',
      goldDark: '43 70% 35%',
      cosmicPurple: '263 45% 55%',
      cosmicPurpleLight: '263 50% 70%',
      cosmicPurpleDark: '263 40% 40%',
      mysticBlue: '220 50% 50%',
      mysticBlueLight: '220 45% 65%',
    },
    isLight: true,
  },
  {
    id: 'celestial',
    name: 'Celestial Atelier',
    colors: {
      background: '228 30% 7%',
      foreground: '42 40% 92%',
      card: '228 25% 11%',
      cardForeground: '42 40% 92%',
      primary: '40 85% 55%',
      primaryForeground: '228 30% 7%',
      secondary: '260 55% 40%',
      secondaryForeground: '42 40% 95%',
      muted: '228 18% 18%',
      mutedForeground: '228 12% 58%',
      accent: '260 45% 32%',
      accentForeground: '42 40% 95%',
      border: '40 50% 28%',
      gold: '40 85% 55%',
      goldLight: '38 90% 68%',
      goldDark: '40 75% 38%',
      cosmicPurple: '260 55% 40%',
      cosmicPurpleLight: '260 65% 55%',
      cosmicPurpleDark: '260 45% 25%',
      mysticBlue: '225 60% 22%',
      mysticBlueLight: '225 50% 35%',
    },
    isLight: false,
  },
];

interface ThemeContextType {
  theme: Theme;
  setTheme: (themeId: ThemeId) => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  accentColor: string | null;
  setAccentColor: (color: string | null) => void;
  applyCustomColors: (colors: Theme['colors']) => void;
  syncFromProfile: (themeId: string, fontSize: FontSize, accentColor: string | null) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

const STORAGE_KEY = 'taromea_theme';
const FONT_SIZE_KEY = 'taromea_font_size';
const ACCENT_COLOR_KEY = 'taromea_accent_color';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return (stored as ThemeId) || 'celestial';
  });
  
  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    const stored = localStorage.getItem(FONT_SIZE_KEY);
    return (stored as FontSize) || 'medium';
  });
  
  const [accentColor, setAccentColorState] = useState<string | null>(() => {
    return localStorage.getItem(ACCENT_COLOR_KEY);
  });

  const theme = themes.find(t => t.id === themeId) || themes[0];

  // Apply theme colors
  const applyColors = useCallback((colors: Theme['colors'], customAccent?: string | null) => {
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
    
    // Apply accent color override if set
    const goldColor = customAccent || colors.gold;
    root.style.setProperty('--gold', goldColor);
    root.style.setProperty('--gold-light', colors.goldLight);
    root.style.setProperty('--gold-dark', colors.goldDark);
    root.style.setProperty('--cosmic-purple', colors.cosmicPurple);
    root.style.setProperty('--cosmic-purple-light', colors.cosmicPurpleLight);
    root.style.setProperty('--cosmic-purple-dark', colors.cosmicPurpleDark);
    root.style.setProperty('--mystic-blue', colors.mysticBlue);
    root.style.setProperty('--mystic-blue-light', colors.mysticBlueLight);
  }, []);

  // Apply font sizes
  const applyFontSize = useCallback((size: FontSize) => {
    const root = document.documentElement;
    const sizes = FONT_SIZES[size];
    root.style.fontSize = `${sizes.base}px`;
    root.style.setProperty('--font-size-base', `${sizes.base}px`);
    root.style.setProperty('--font-size-display', `${sizes.display}px`);
  }, []);

  // Apply theme when it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, themeId);
    applyColors(theme.colors, accentColor);
  }, [themeId, theme, accentColor, applyColors]);

  // Apply font size when it changes
  useEffect(() => {
    localStorage.setItem(FONT_SIZE_KEY, fontSize);
    applyFontSize(fontSize);
  }, [fontSize, applyFontSize]);

  // Apply accent color when it changes
  useEffect(() => {
    if (accentColor) {
      localStorage.setItem(ACCENT_COLOR_KEY, accentColor);
      document.documentElement.style.setProperty('--gold', accentColor);
    } else {
      localStorage.removeItem(ACCENT_COLOR_KEY);
      document.documentElement.style.setProperty('--gold', theme.colors.gold);
    }
  }, [accentColor, theme.colors.gold]);

  const setTheme = (id: ThemeId) => {
    setThemeId(id);
  };

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size);
  };

  const setAccentColor = (color: string | null) => {
    setAccentColorState(color);
  };

  const applyCustomColors = (colors: Theme['colors']) => {
    applyColors(colors, null);
  };

  // Use refs to track current values without causing callback recreation
  const currentThemeIdRef = useRef(themeId);
  const currentFontSizeRef = useRef(fontSize);
  const currentAccentColorRef = useRef(accentColor);

  // Keep refs in sync with state
  useEffect(() => {
    currentThemeIdRef.current = themeId;
  }, [themeId]);

  useEffect(() => {
    currentFontSizeRef.current = fontSize;
  }, [fontSize]);

  useEffect(() => {
    currentAccentColorRef.current = accentColor;
  }, [accentColor]);

  // Stable callback that uses refs instead of state dependencies
  const syncFromProfile = useCallback((profileThemeId: string, profileFontSize: FontSize, profileAccentColor: string | null) => {
    // Only sync if different from current (using refs to avoid stale closure)
    const currentTheme = currentThemeIdRef.current;
    const currentFont = currentFontSizeRef.current;
    const currentAccent = currentAccentColorRef.current;

    if (themes.some(t => t.id === profileThemeId) && profileThemeId !== currentTheme) {
      setThemeId(profileThemeId as ThemeId);
      localStorage.setItem(STORAGE_KEY, profileThemeId);
    }
    if (profileFontSize && profileFontSize !== currentFont) {
      setFontSizeState(profileFontSize);
      localStorage.setItem(FONT_SIZE_KEY, profileFontSize);
    }
    if (profileAccentColor !== currentAccent) {
      setAccentColorState(profileAccentColor);
      if (profileAccentColor) {
        localStorage.setItem(ACCENT_COLOR_KEY, profileAccentColor);
      } else {
        localStorage.removeItem(ACCENT_COLOR_KEY);
      }
    }
  }, []); // Empty deps - callback is now stable

  // Register theme sync callback for auth hook (runs only once)
  useEffect(() => {
    setThemeSyncCallback((themeId, fontSize, accentColor) => {
      syncFromProfile(themeId, fontSize as FontSize, accentColor);
    });

    return () => {
      setThemeSyncCallback(null);
    };
  }, [syncFromProfile]);

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      setTheme, 
      fontSize, 
      setFontSize, 
      accentColor, 
      setAccentColor, 
      applyCustomColors,
      syncFromProfile
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

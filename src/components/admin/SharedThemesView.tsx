import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { 
  Palette, 
  Heart, 
  Eye,
  EyeOff,
  Trash2,
  RefreshCw,
  Search,
  Star,
  Sun,
  Moon,
  User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';

interface SharedTheme {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  colors: unknown;
  is_public: boolean | null;
  is_light: boolean | null;
  likes_count: number | null;
  created_at: string | null;
  // Joined
  user_profile?: {
    display_name: string | null;
  } | null;
}

// Helper to safely get color from unknown colors object
const getColor = (colors: unknown, key: string): string => {
  if (colors && typeof colors === 'object' && key in colors) {
    const value = (colors as Record<string, unknown>)[key];
    return typeof value === 'string' ? value : '#888';
  }
  return '#888';
};

const getColorValues = (colors: unknown): string[] => {
  if (colors && typeof colors === 'object') {
    return Object.values(colors as Record<string, unknown>)
      .filter((v): v is string => typeof v === 'string')
      .slice(0, 4);
  }
  return ['#888', '#888', '#888', '#888'];
};

interface SharedThemesViewProps {
  onBack: () => void;
}

export function SharedThemesView({ onBack }: SharedThemesViewProps) {
  const { toast } = useToast();
  const [themes, setThemes] = useState<SharedTheme[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState<SharedTheme | null>(null);
  const [showPreviewDialog, setShowPreviewDialog] = useState(false);

  useEffect(() => {
    fetchThemes();
  }, []);

  const fetchThemes = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('shared_themes')
        .select('*')
        .order('likes_count', { ascending: false });

      if (error) throw error;

      // Fetch user profiles
      const userIds = [...new Set((data || []).map(t => t.user_id))];
      const { data: profiles } = await supabase
        .from('profiles')
        .select('user_id, display_name')
        .in('user_id', userIds);

      const profileMap = new Map(profiles?.map(p => [p.user_id, p]) || []);

      const themesWithProfiles = (data || []).map(theme => ({
        ...theme,
        user_profile: profileMap.get(theme.user_id) || null
      }));

      setThemes(themesWithProfiles);
    } catch (error) {
      console.error('Error fetching themes:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać motywów',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTogglePublic = async (theme: SharedTheme) => {
    try {
      const { error } = await supabase
        .from('shared_themes')
        .update({ is_public: !theme.is_public })
        .eq('id', theme.id);

      if (error) throw error;

      setThemes(prev => prev.map(t => 
        t.id === theme.id ? { ...t, is_public: !t.is_public } : t
      ));

      toast({
        title: theme.is_public ? 'Motyw ukryty' : 'Motyw upubliczniony',
        description: `${theme.name} jest teraz ${theme.is_public ? 'ukryty' : 'publiczny'}`
      });
    } catch (error) {
      console.error('Error toggling theme visibility:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zmienić widoczności',
        variant: 'destructive'
      });
    }
  };

  const handleDeleteTheme = async (theme: SharedTheme) => {
    if (!confirm(`Czy na pewno chcesz usunąć motyw "${theme.name}"?`)) return;

    try {
      const { error } = await supabase
        .from('shared_themes')
        .delete()
        .eq('id', theme.id);

      if (error) throw error;

      setThemes(prev => prev.filter(t => t.id !== theme.id));
      setShowPreviewDialog(false);
      setSelectedTheme(null);

      toast({
        title: 'Motyw usunięty',
        description: `${theme.name} został usunięty`
      });
    } catch (error) {
      console.error('Error deleting theme:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć motywu',
        variant: 'destructive'
      });
    }
  };

  const filteredThemes = themes.filter(theme =>
    theme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    theme.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    theme.user_profile?.display_name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const publicThemes = filteredThemes.filter(t => t.is_public);
  const privateThemes = filteredThemes.filter(t => !t.is_public);

  const renderColorPreview = (colors: Record<string, string>) => {
    const colorKeys = ['background', 'foreground', 'primary', 'secondary', 'accent'];
    return (
      <div className="flex gap-1">
        {colorKeys.map(key => (
          <div
            key={key}
            className="w-4 h-4 rounded-full border border-white/20"
            style={{ backgroundColor: colors[key] || '#888' }}
            title={key}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="Motywy społeczności" onBack={onBack} />

      <div className="px-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-xl font-display text-gold">{themes.length}</p>
            <p className="text-[0.625rem] text-muted-foreground">Wszystkie</p>
          </div>
          <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-xl font-display text-green-400">{publicThemes.length}</p>
            <p className="text-[0.625rem] text-muted-foreground">Publiczne</p>
          </div>
          <div className="p-3 rounded-xl bg-card/50 border border-gold/10 text-center">
            <p className="text-xl font-display text-red-400">
              {themes.reduce((acc, t) => acc + (t.likes_count || 0), 0)}
            </p>
            <p className="text-[0.625rem] text-muted-foreground">Polubień</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Szukaj motywów..."
            className="pl-10 bg-card/50 border-gold/20"
          />
        </div>

        {/* Refresh */}
        <Button variant="outline" className="w-full border-gold/20" onClick={fetchThemes} disabled={isLoading}>
          <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
          Odśwież listę
        </Button>

        {/* Themes List */}
        <ScrollArea className="h-[calc(100vh-380px)]">
          <div className="space-y-4">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredThemes.length > 0 ? (
              <>
                {/* Public Themes */}
                {publicThemes.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                      <Eye className="w-3 h-3" />
                      Publiczne ({publicThemes.length})
                    </h3>
                    {publicThemes.map(theme => (
                      <motion.div
                        key={theme.id}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => {
                          setSelectedTheme(theme);
                          setShowPreviewDialog(true);
                        }}
                        className="p-4 rounded-xl bg-card/50 border border-gold/10 hover:border-gold/30 cursor-pointer transition-all"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-xl overflow-hidden flex flex-wrap">
                            {getColorValues(theme.colors).map((color, idx) => (
                              <div
                                key={idx}
                                className="w-6 h-6"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="font-display text-sm text-foreground truncate">{theme.name}</h4>
                              {theme.is_light ? (
                                <Sun className="w-3 h-3 text-yellow-400" />
                              ) : (
                                <Moon className="w-3 h-3 text-blue-400" />
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground truncate">
                              {theme.user_profile?.display_name || 'Nieznany autor'}
                            </p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="flex items-center gap-1 text-[0.625rem] text-red-400">
                                <Heart className="w-3 h-3" />
                                {theme.likes_count || 0}
                              </span>
                              <span className="text-[0.625rem] text-muted-foreground">
                                {theme.created_at && format(new Date(theme.created_at), 'd MMM yyyy', { locale: pl })}
                              </span>
                            </div>
                          </div>
                          <Switch
                            checked={theme.is_public || false}
                            onCheckedChange={() => handleTogglePublic(theme)}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Private/Hidden Themes */}
                {privateThemes.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                      <EyeOff className="w-3 h-3" />
                      Ukryte ({privateThemes.length})
                    </h3>
                    {privateThemes.map(theme => (
                      <motion.div
                        key={theme.id}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => {
                          setSelectedTheme(theme);
                          setShowPreviewDialog(true);
                        }}
                        className="p-4 rounded-xl bg-card/30 border border-gold/5 hover:border-gold/20 cursor-pointer transition-all opacity-70"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-xl overflow-hidden flex flex-wrap">
                            {getColorValues(theme.colors).map((color, idx) => (
                              <div
                                key={idx}
                                className="w-6 h-6"
                                style={{ backgroundColor: color }}
                              />
                            ))}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="font-display text-sm text-foreground truncate">{theme.name}</h4>
                              <Badge variant="outline" className="text-[0.625rem]">Ukryty</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground truncate">
                              {theme.user_profile?.display_name || 'Nieznany autor'}
                            </p>
                          </div>
                          <Switch
                            checked={theme.is_public || false}
                            onCheckedChange={() => handleTogglePublic(theme)}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Palette className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">
                  {searchQuery ? 'Nie znaleziono motywów' : 'Brak motywów społeczności'}
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Preview Dialog */}
      <Dialog open={showPreviewDialog} onOpenChange={setShowPreviewDialog}>
        <DialogContent className="bg-card border-gold/20 max-w-md">
          <DialogHeader>
            <DialogTitle>Podgląd motywu</DialogTitle>
          </DialogHeader>
          {selectedTheme && (
            <div className="space-y-4">
              {/* Color Preview */}
              <div 
                className="p-6 rounded-xl border"
                style={{ 
                  backgroundColor: getColor(selectedTheme.colors, 'background'),
                  borderColor: getColor(selectedTheme.colors, 'border')
                }}
              >
                <h4 
                  className="font-display text-lg mb-2"
                  style={{ color: getColor(selectedTheme.colors, 'foreground') }}
                >
                  {selectedTheme.name}
                </h4>
                <p 
                  className="text-sm mb-4"
                  style={{ color: getColor(selectedTheme.colors, 'mutedForeground') }}
                >
                  {selectedTheme.description || 'Brak opisu'}
                </p>
                <div className="flex gap-2">
                  <div 
                    className="px-4 py-2 rounded-lg text-sm"
                    style={{ 
                      backgroundColor: getColor(selectedTheme.colors, 'primary'),
                      color: getColor(selectedTheme.colors, 'primaryForeground')
                    }}
                  >
                    Przycisk
                  </div>
                  <div 
                    className="px-4 py-2 rounded-lg text-sm border"
                    style={{ 
                      backgroundColor: getColor(selectedTheme.colors, 'secondary'),
                      color: getColor(selectedTheme.colors, 'secondaryForeground'),
                      borderColor: getColor(selectedTheme.colors, 'border')
                    }}
                  >
                    Wariant
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Autor</span>
                  <span className="text-foreground">{selectedTheme.user_profile?.display_name || 'Nieznany'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Polubienia</span>
                  <span className="flex items-center gap-1 text-red-400">
                    <Heart className="w-3 h-3" />
                    {selectedTheme.likes_count || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tryb</span>
                  <span className="flex items-center gap-1">
                    {selectedTheme.is_light ? (
                      <>
                        <Sun className="w-3 h-3 text-yellow-400" />
                        Jasny
                      </>
                    ) : (
                      <>
                        <Moon className="w-3 h-3 text-blue-400" />
                        Ciemny
                      </>
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge className={selectedTheme.is_public ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}>
                    {selectedTheme.is_public ? 'Publiczny' : 'Ukryty'}
                  </Badge>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2 pt-4 border-t border-gold/10">
                <Button
                  variant="outline"
                  className="border-gold/20"
                  onClick={() => handleTogglePublic(selectedTheme)}
                >
                  {selectedTheme.is_public ? (
                    <>
                      <EyeOff className="w-4 h-4 mr-2" />
                      Ukryj
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4 mr-2" />
                      Upublicznij
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  className="border-red-500/30 hover:bg-red-500/10 text-red-400"
                  onClick={() => handleDeleteTheme(selectedTheme)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Usuń
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

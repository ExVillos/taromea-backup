import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Layers,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
  Search,
  User,
  Star,
  Trash2,
  Languages,
  Loader2,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { getLanguageDisplayCode } from '@/contexts/LanguageContext';

const CATEGORY_OPTIONS = ['love', 'family', 'karmic', 'money', 'problems', 'personality', 'travel', 'education', 'zodiac', 'other'];

const CATEGORY_LABELS: Record<string, string> = {
  love: 'Miłość', family: 'Rodzina', karmic: 'Karmiczny', money: 'Pieniądze',
  problems: 'Problemy', personality: 'Osobowość', travel: 'Podróże',
  education: 'Edukacja', zodiac: 'Zodiak', other: 'Inne'
};

const LANGUAGE_OPTIONS = ['pl','en','de','nl','ru','uk','pt','it','es','fr','sv','no'];

const TRANSLATION_LANGS = ['en','de','nl','ru','uk','pt','it','es','fr','sv','no'];

interface CommunitySpread {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  card_count: number;
  positions: unknown;
  status: string;
  rating_avg: number | null;
  rating_count: number | null;
  rejection_reason: string | null;
  created_at: string;
  updated_at: string;
  author_name?: string;
  original_language?: string;
  category?: string;
  name_en?: string | null;
  name_de?: string | null;
  name_nl?: string | null;
  name_ru?: string | null;
  name_uk?: string | null;
  name_pt?: string | null;
  name_it?: string | null;
  name_es?: string | null;
  name_fr?: string | null;
  name_sv?: string | null;
  name_no?: string | null;
}

const isFullyTranslated = (spread: CommunitySpread): boolean => {
  return TRANSLATION_LANGS.every(l => {
    const key = `name_${l}` as keyof CommunitySpread;
    return !!spread[key];
  });
};

interface CommunitySpreadsModerationViewProps {
  onBack: () => void;
}

export function CommunitySpreadsModerationView({ onBack }: CommunitySpreadsModerationViewProps) {
  const { toast } = useToast();
  const [spreads, setSpreads] = useState<CommunitySpread[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpread, setSelectedSpread] = useState<CommunitySpread | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterLanguage, setFilterLanguage] = useState<string>('all');

  const fetchSpreads = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('community_spreads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Fetch author names
      const userIds = [...new Set((data || []).map(s => s.user_id))];
      const { data: profiles } = await supabase
        .from('profiles')
        .select('user_id, display_name')
        .in('user_id', userIds);

      const profileMap = new Map(profiles?.map(p => [p.user_id, p.display_name]) || []);

      const spreadsWithAuthors = (data || []).map(spread => ({
        ...spread,
        author_name: profileMap.get(spread.user_id) || 'Nieznany użytkownik'
      }));

      setSpreads(spreadsWithAuthors);
    } catch (error) {
      console.error('Error fetching spreads:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać rozkładów',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchSpreads();
  }, [fetchSpreads]);

  const handleApprove = async (spread: CommunitySpread) => {
    setIsProcessing(true);
    try {
      const { error } = await supabase
        .from('community_spreads')
        .update({ 
          status: 'approved',
          rejection_reason: null 
        })
        .eq('id', spread.id);

      if (error) throw error;

      setSpreads(prev => prev.map(s => 
        s.id === spread.id ? { ...s, status: 'approved', rejection_reason: null } : s
      ));

      toast({
        title: 'Rozkład zatwierdzony',
        description: `"${spread.name}" jest teraz publiczny`
      });

      setShowDetailDialog(false);
      setSelectedSpread(null);
    } catch (error) {
      console.error('Error approving spread:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zatwierdzić rozkładu',
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async () => {
    if (!selectedSpread || !rejectionReason.trim()) {
      toast({
        title: 'Wymagany powód',
        description: 'Podaj powód odrzucenia rozkładu',
        variant: 'destructive'
      });
      return;
    }

    setIsProcessing(true);
    try {
      const { error } = await supabase
        .from('community_spreads')
        .update({ 
          status: 'rejected',
          rejection_reason: rejectionReason.trim()
        })
        .eq('id', selectedSpread.id);

      if (error) throw error;

      setSpreads(prev => prev.map(s => 
        s.id === selectedSpread.id 
          ? { ...s, status: 'rejected', rejection_reason: rejectionReason.trim() } 
          : s
      ));

      toast({
        title: 'Rozkład odrzucony',
        description: `"${selectedSpread.name}" został odrzucony`
      });

      setShowRejectDialog(false);
      setShowDetailDialog(false);
      setSelectedSpread(null);
      setRejectionReason('');
    } catch (error) {
      console.error('Error rejecting spread:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się odrzucić rozkładu',
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDelete = async (spread: CommunitySpread) => {
    if (!confirm(`Czy na pewno chcesz usunąć rozkład "${spread.name}"? Ta operacja jest nieodwracalna.`)) {
      return;
    }

    setIsProcessing(true);
    try {
      const { error } = await supabase
        .from('community_spreads')
        .delete()
        .eq('id', spread.id);

      if (error) throw error;

      setSpreads(prev => prev.filter(s => s.id !== spread.id));

      toast({
        title: 'Rozkład usunięty',
        description: `"${spread.name}" został trwale usunięty`
      });

      setShowDetailDialog(false);
      setSelectedSpread(null);
    } catch (error) {
      console.error('Error deleting spread:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć rozkładu',
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTranslateSpread = async (spread: CommunitySpread) => {
    setIsTranslating(true);
    try {
      const originalLang = spread.original_language || 'pl';
      
      const nameDescResp = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/translate-spread`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            name: spread.name,
            description: spread.description || undefined,
            sourceLanguage: originalLang,
          }),
        }
      );
      if (!nameDescResp.ok) throw new Error('Translation of name/description failed');
      const nameDescData = await nameDescResp.json();

      const positions = Array.isArray(spread.positions) 
        ? (spread.positions as Array<{index: number; title: string; description: string}>)
        : [];
      
      let positionsTranslations: Record<string, unknown> = {};
      if (positions.length > 0) {
        const posResp = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/translate-spread`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
            },
            body: JSON.stringify({
              positions,
              sourceLanguage: originalLang,
            }),
          }
        );
        if (!posResp.ok) throw new Error('Translation of positions failed');
        const posData = await posResp.json();
        positionsTranslations = posData.positions || {};
      }

      const translations = nameDescData.translations || {};
      
      const updateData: Record<string, unknown> = { positions_translations: positionsTranslations };
      
      // When source is not Polish, store Polish positions in base 'positions' column
      if (originalLang !== 'pl' && positionsTranslations && typeof positionsTranslations === 'object' && 'pl' in positionsTranslations) {
        const plPositions = (positionsTranslations as Record<string, unknown>)['pl'];
        if (Array.isArray(plPositions)) {
          const originalPositions = Array.isArray(spread.positions)
            ? (spread.positions as Array<{ index: number; title: string; description: string }>)
            : [];
          updateData['positions'] = plPositions.map((pos: { index?: number; title?: string; description?: string }, idx: number) => ({
            index: pos.index ?? originalPositions[idx]?.index ?? idx + 1,
            title: pos.title || originalPositions[idx]?.title || '',
            description: pos.description || originalPositions[idx]?.description || '',
          }));
          delete (positionsTranslations as Record<string, unknown>)['pl'];
        }
      }
      
      for (const [lang, content] of Object.entries(translations)) {
        const typedContent = content as { name?: string; description?: string };
        if (lang === 'pl') {
          if (originalLang !== 'pl') {
            if (typedContent.name) updateData['name'] = typedContent.name;
            if (typedContent.description) updateData['description'] = typedContent.description;
          }
          continue;
        }
        if (typedContent.name) updateData[`name_${lang}`] = typedContent.name;
        if (typedContent.description) updateData[`description_${lang}`] = typedContent.description;
      }

      const { error } = await supabase
        .from('community_spreads')
        .update(updateData)
        .eq('id', spread.id);

      if (error) throw error;

      toast({
        title: 'Tłumaczenia wygenerowane',
        description: `Rozkład "${spread.name}" przetłumaczono na wszystkie języki`
      });

      fetchSpreads();
    } catch (error) {
      console.error('Translation error:', error);
      toast({
        title: 'Błąd tłumaczenia',
        description: error instanceof Error ? error.message : 'Nie udało się przetłumaczyć',
        variant: 'destructive'
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const filteredSpreads = spreads.filter(spread =>
    (spread.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    spread.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    spread.author_name?.toLowerCase().includes(searchQuery.toLowerCase())) &&
    spread.status === activeTab &&
    (filterCategory === 'all' || spread.category === filterCategory) &&
    (filterLanguage === 'all' || (spread.original_language || 'pl') === filterLanguage)
  );

  const pendingCount = spreads.filter(s => s.status === 'pending').length;
  const approvedCount = spreads.filter(s => s.status === 'approved').length;
  const rejectedCount = spreads.filter(s => s.status === 'rejected').length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-400"><Clock className="w-3 h-3 mr-1" />Oczekuje</Badge>;
      case 'approved':
        return <Badge className="bg-green-500/20 text-green-400"><CheckCircle className="w-3 h-3 mr-1" />Zatwierdzony</Badge>;
      case 'rejected':
        return <Badge className="bg-red-500/20 text-red-400"><XCircle className="w-3 h-3 mr-1" />Odrzucony</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title="Moderacja rozkładów" onBack={onBack} />

      <div className="px-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="p-3 rounded-xl bg-card/50 border border-yellow-500/20 text-center">
            <p className="text-xl font-display text-yellow-400">{pendingCount}</p>
            <p className="text-[0.625rem] text-muted-foreground">Oczekujące</p>
          </div>
          <div className="p-3 rounded-xl bg-card/50 border border-green-500/20 text-center">
            <p className="text-xl font-display text-green-400">{approvedCount}</p>
            <p className="text-[0.625rem] text-muted-foreground">Zatwierdzone</p>
          </div>
          <div className="p-3 rounded-xl bg-card/50 border border-red-500/20 text-center">
            <p className="text-xl font-display text-red-400">{rejectedCount}</p>
            <p className="text-[0.625rem] text-muted-foreground">Odrzucone</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Szukaj rozkładów..."
            className="pl-10 bg-card/50 border-gold/20"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 gap-2">
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="bg-card/50 border-gold/20 text-sm">
              <SelectValue placeholder="Kategoria" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-gold/20">
              <SelectItem value="all">Wszystkie kategorie</SelectItem>
              {CATEGORY_OPTIONS.map(cat => (
                <SelectItem key={cat} value={cat}>{CATEGORY_LABELS[cat] || cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterLanguage} onValueChange={setFilterLanguage}>
            <SelectTrigger className="bg-card/50 border-gold/20 text-sm">
              <SelectValue placeholder="Język" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-gold/20">
              <SelectItem value="all">Wszystkie języki</SelectItem>
              {LANGUAGE_OPTIONS.map(lang => (
                <SelectItem key={lang} value={lang}>{getLanguageDisplayCode(lang)}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
          <TabsList className="w-full bg-card/50 border border-gold/20">
            <TabsTrigger value="pending" className="flex-1 data-[state=active]:bg-yellow-500/20">
              <Clock className="w-4 h-4 mr-1" />
              Oczekujące ({pendingCount})
            </TabsTrigger>
            <TabsTrigger value="approved" className="flex-1 data-[state=active]:bg-green-500/20">
              <CheckCircle className="w-4 h-4 mr-1" />
              Zatwierdzone
            </TabsTrigger>
            <TabsTrigger value="rejected" className="flex-1 data-[state=active]:bg-red-500/20">
              <XCircle className="w-4 h-4 mr-1" />
              Odrzucone
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Refresh */}
        <Button variant="outline" className="w-full border-gold/20" onClick={fetchSpreads} disabled={isLoading}>
          <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
          Odśwież listę
        </Button>

        {/* Spreads List */}
        <div className="space-y-2">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredSpreads.length > 0 ? (
              filteredSpreads.map((spread, index) => (
                <motion.div
                  key={spread.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => {
                    setSelectedSpread(spread);
                    setShowDetailDialog(true);
                  }}
                  className="p-4 rounded-xl bg-card/50 border border-gold/10 hover:border-gold/30 cursor-pointer transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                      <Layers className="w-5 h-5 text-gold" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-display text-sm text-foreground truncate">{spread.name}</h4>
                        {getStatusBadge(spread.status)}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        {spread.description || 'Brak opisu'}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-[0.625rem] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {spread.author_name}
                        </span>
                        <span className="flex items-center gap-1">
                          <Layers className="w-3 h-3" />
                          {spread.card_count} kart
                        </span>
                        {spread.rating_count && spread.rating_count > 0 && (
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-yellow-400" />
                            {spread.rating_avg?.toFixed(1)} ({spread.rating_count})
                          </span>
                        )}
                      </div>
                      {/* Category + Language + Translation badges */}
                      <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                        {spread.category && (
                          <Badge variant="outline" className="text-[0.6rem] px-1.5 py-0 border-gold/20">
                            {CATEGORY_LABELS[spread.category] || spread.category}
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-[0.6rem] px-1.5 py-0 border-gold/20">
                          <Globe className="w-2.5 h-2.5 mr-0.5" />
                          {getLanguageDisplayCode(spread.original_language || 'pl')}
                        </Badge>
                        {spread.status === 'approved' && (
                          isFullyTranslated(spread) ? (
                            <Badge className="text-[0.6rem] px-1.5 py-0 bg-green-500/20 text-green-400 border-0">
                              <Languages className="w-2.5 h-2.5 mr-0.5" />
                              Przetłumaczono
                            </Badge>
                          ) : (
                            <Badge className="text-[0.6rem] px-1.5 py-0 bg-yellow-500/20 text-yellow-400 border-0">
                              <Languages className="w-2.5 h-2.5 mr-0.5" />
                              Brak tłumaczeń
                            </Badge>
                          )
                        )}
                      </div>
                    </div>
                    <span className="text-[0.625rem] text-muted-foreground">
                      {format(new Date(spread.created_at), 'd MMM', { locale: pl })}
                    </span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Layers className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">
                  {searchQuery ? 'Nie znaleziono rozkładów' : `Brak rozkładów ${activeTab === 'pending' ? 'oczekujących' : activeTab === 'approved' ? 'zatwierdzonych' : 'odrzuconych'}`}
                </p>
              </div>
            )}
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="bg-card border-gold/20 max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Szczegóły rozkładu</DialogTitle>
          </DialogHeader>
          {selectedSpread && (
            <div className="space-y-4">
              {/* Basic Info */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-lg">{selectedSpread.name}</h4>
                  {getStatusBadge(selectedSpread.status)}
                </div>
                <p className="text-sm text-muted-foreground">
                  {selectedSpread.description || 'Brak opisu'}
                </p>
              </div>

              {/* Meta */}
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="p-2 rounded-lg bg-card/50 border border-gold/10">
                  <p className="text-[0.625rem] text-muted-foreground">Autor</p>
                  <p className="text-foreground">{selectedSpread.author_name}</p>
                </div>
                <div className="p-2 rounded-lg bg-card/50 border border-gold/10">
                  <p className="text-[0.625rem] text-muted-foreground">Karty</p>
                  <p className="text-foreground">{selectedSpread.card_count}</p>
                </div>
                <div className="p-2 rounded-lg bg-card/50 border border-gold/10">
                  <p className="text-[0.625rem] text-muted-foreground">Data utworzenia</p>
                  <p className="text-foreground">{format(new Date(selectedSpread.created_at), 'd MMM yyyy', { locale: pl })}</p>
                </div>
                <div className="p-2 rounded-lg bg-card/50 border border-gold/10">
                  <p className="text-[0.625rem] text-muted-foreground">Ocena</p>
                  <p className="text-foreground flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-400" />
                    {selectedSpread.rating_avg?.toFixed(1) || '-'} ({selectedSpread.rating_count || 0})
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-card/50 border border-gold/10">
                  <p className="text-[0.625rem] text-muted-foreground">Oryginalny język</p>
                  <p className="text-foreground flex items-center gap-1">
                    <Globe className="w-3 h-3 text-muted-foreground" />
                    {getLanguageDisplayCode(selectedSpread.original_language || 'pl')}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-card/50 border border-gold/10">
                  <p className="text-[0.625rem] text-muted-foreground">Kategoria</p>
                  <p className="text-foreground">
                    {CATEGORY_LABELS[selectedSpread.category || 'other'] || selectedSpread.category || 'Inne'}
                  </p>
                </div>
              </div>

              {/* Positions */}
              <div className="space-y-2">
                <h5 className="text-sm font-display text-muted-foreground">Pozycje kart</h5>
                <div className="space-y-1 max-h-40 overflow-y-auto">
                  {Array.isArray(selectedSpread.positions) && (selectedSpread.positions as Array<{index: number; title: string; description?: string}>).map((pos, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-card/30 border border-gold/5 text-xs">
                      <span className="text-gold">{pos.index}.</span> {pos.title}
                      {pos.description && (
                        <p className="text-muted-foreground mt-0.5 text-[0.625rem]">{pos.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Rejection Reason */}
              {selectedSpread.status === 'rejected' && selectedSpread.rejection_reason && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                  <p className="text-[0.625rem] text-red-400 uppercase tracking-wider mb-1">Powód odrzucenia</p>
                  <p className="text-sm text-foreground">{selectedSpread.rejection_reason}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col gap-2 pt-4 border-t border-gold/10">
                {selectedSpread.status === 'pending' && (
                  <>
                    <Button
                      onClick={() => handleApprove(selectedSpread)}
                      className="w-full bg-green-600 hover:bg-green-700"
                      disabled={isProcessing}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Zatwierdź rozkład
                    </Button>
                    <Button
                      onClick={() => handleTranslateSpread(selectedSpread)}
                      variant="outline"
                      className="w-full border-gold/30 text-gold hover:bg-gold/10"
                      disabled={isProcessing || isTranslating}
                    >
                      {isTranslating ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Languages className="w-4 h-4 mr-2" />
                      )}
                      {isTranslating ? 'Tłumaczenie...' : 'Przetłumacz AI'}
                    </Button>
                    <Button
                      onClick={() => setShowRejectDialog(true)}
                      variant="outline"
                      className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10"
                      disabled={isProcessing}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Odrzuć rozkład
                    </Button>
                  </>
                )}
                {selectedSpread.status === 'rejected' && (
                  <Button
                    onClick={() => handleApprove(selectedSpread)}
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={isProcessing}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Przywróć i zatwierdź
                  </Button>
                )}
                {selectedSpread.status === 'approved' && (
                  <>
                    <Button
                      onClick={() => handleTranslateSpread(selectedSpread)}
                      variant="outline"
                      className="w-full border-gold/30 text-gold hover:bg-gold/10"
                      disabled={isProcessing || isTranslating}
                    >
                      {isTranslating ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Languages className="w-4 h-4 mr-2" />
                      )}
                      {isTranslating ? 'Tłumaczenie...' : 'Przetłumacz AI'}
                    </Button>
                    <Button
                      onClick={() => setShowRejectDialog(true)}
                      variant="outline"
                      className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10"
                      disabled={isProcessing}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Wycofaj zatwierdzenie
                    </Button>
                  </>
                )}
                <Button
                  onClick={() => handleDelete(selectedSpread)}
                  variant="ghost"
                  className="w-full text-red-400 hover:bg-red-500/10"
                  disabled={isProcessing}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Usuń trwale
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent className="bg-card border-gold/20 max-w-md">
          <DialogHeader>
            <DialogTitle>Odrzuć rozkład</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Podaj powód odrzucenia rozkładu "{selectedSpread?.name}". 
              Autor otrzyma powiadomienie z tym uzasadnieniem.
            </p>
            <Textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Powód odrzucenia..."
              className="bg-card/50 border-gold/20 min-h-[100px]"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowRejectDialog(false);
                setRejectionReason('');
              }}
              className="border-gold/20"
            >
              Anuluj
            </Button>
            <Button
              onClick={handleReject}
              className="bg-red-600 hover:bg-red-700"
              disabled={isProcessing || !rejectionReason.trim()}
            >
              Odrzuć
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

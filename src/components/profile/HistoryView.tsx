import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageSquare, Layout, Sun, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { formatDistanceToNow, Locale } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import { getCardById } from '@/data/tarotCards';
import { getFullCardTranslation } from '@/data/cardTranslations';

const dateLocales: Record<string, Locale> = {
  pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb
};

interface HistoryViewProps {
  onBack: () => void;
}

interface HistoryItem {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  type: string;
}

export function HistoryView({ onBack }: HistoryViewProps) {
  const { language, t } = useLanguage();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('card-of-day');
  const [cardOfDayHistory, setCardOfDayHistory] = useState<HistoryItem[]>([]);
  const [spreadsHistory, setSpreadsHistory] = useState<HistoryItem[]>([]);
  const [guideConversations, setGuideConversations] = useState<HistoryItem[]>([]);
  const [mentorConversations, setMentorConversations] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const dateLocale = dateLocales[language] || enUS;

  const getTranslatedCardName = (cardId: string): string => {
    const card = getCardById(cardId);
    if (card) {
      return getFullCardTranslation(card, language).name;
    }
    return cardId;
  };

  useEffect(() => {
    if (!user) return;

    const fetchHistory = async () => {
      setLoading(true);
      try {
        // Fetch Card of Day history
        const { data: cardOfDayData } = await supabase
          .from('card_of_day_history')
          .select('*')
          .eq('user_id', user.id)
          .order('drawn_at', { ascending: false })
          .limit(50);

        if (cardOfDayData) {
          setCardOfDayHistory(cardOfDayData.map(item => ({
            id: item.id,
            title: getTranslatedCardName(item.card_id),
            subtitle: item.is_reversed ? t('history.reversed') : t('history.upright'),
            date: item.drawn_at,
            type: 'card-of-day'
          })));
        }

        // Fetch Spreads from journal entries
        const { data: spreadsData } = await supabase
          .from('journal_entries')
          .select('*')
          .eq('user_id', user.id)
          .eq('entry_type', 'spread')
          .order('created_at', { ascending: false })
          .limit(50);

        if (spreadsData) {
          setSpreadsHistory(spreadsData.map(item => ({
            id: item.id,
            title: item.spread_name,
            subtitle: item.question || undefined,
            date: item.created_at,
            type: 'spread'
          })));
        }

        // Fetch Guide conversations from spread sessions
        const { data: guideData } = await supabase
          .from('spread_sessions')
          .select('*')
          .eq('user_id', user.id)
          .not('messages', 'is', null)
          .order('created_at', { ascending: false })
          .limit(50);

        if (guideData) {
          setGuideConversations(guideData.map(item => ({
            id: item.id,
            title: item.spread_name,
            subtitle: item.user_intention || undefined,
            date: item.created_at || '',
            type: 'guide-chat'
          })));
        }

        // Fetch Mentor conversations
        const { data: mentorData } = await supabase
          .from('mentor_conversations')
          .select('*, mentor_messages(content, created_at)')
          .eq('user_id', user.id)
          .order('updated_at', { ascending: false })
          .limit(50);

        if (mentorData) {
          setMentorConversations(mentorData.map(item => ({
            id: item.id,
            title: t('history.conversationWithMentor'),
            subtitle: (item.mentor_messages as any[])?.[0]?.content?.substring(0, 50) || undefined,
            date: item.updated_at,
            type: 'mentor-chat'
          })));
        }
      } catch (err) {
        console.error('Error fetching history:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user, t]);

  const formatDate = (dateStr: string) => {
    try {
      return formatDistanceToNow(new Date(dateStr), { 
        addSuffix: true, 
        locale: dateLocale 
      });
    } catch {
      return dateStr;
    }
  };

  const handleDelete = async (item: HistoryItem) => {
    try {
      switch (item.type) {
        case 'card-of-day':
          await supabase.from('card_of_day_history').delete().eq('id', item.id);
          setCardOfDayHistory(prev => prev.filter(i => i.id !== item.id));
          break;
        case 'spread':
          await supabase.from('journal_entries').delete().eq('id', item.id);
          setSpreadsHistory(prev => prev.filter(i => i.id !== item.id));
          break;
        case 'guide-chat':
          await supabase.from('spread_sessions').delete().eq('id', item.id);
          setGuideConversations(prev => prev.filter(i => i.id !== item.id));
          break;
        case 'mentor-chat':
          await supabase.from('mentor_conversations').delete().eq('id', item.id);
          setMentorConversations(prev => prev.filter(i => i.id !== item.id));
          break;
      }
    } catch (err) {
      console.error('Error deleting item:', err);
    }
  };

  const renderHistoryList = (items: HistoryItem[]) => {
    if (loading) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
        </div>
      );
    }

    if (items.length === 0) {
      return (
        <div className="text-center py-12 text-muted-foreground">
          {t('history.noData')}
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center justify-between p-3 bg-card border border-border rounded-lg"
          >
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm truncate">{item.title}</h4>
              {item.subtitle && (
                <p className="text-xs text-muted-foreground truncate">{item.subtitle}</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">{formatDate(item.date)}</p>
            </div>
            <div className="flex items-center gap-2 ml-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-destructive hover:text-destructive"
                onClick={() => handleDelete(item)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-background"
    >
      <PageHeader title={t('history.title')} onBack={onBack} />

      <div className="p-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="card-of-day" className="text-xs px-1">
              <Sun className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">{t('history.cardOfDay')}</span>
            </TabsTrigger>
            <TabsTrigger value="spreads" className="text-xs px-1">
              <Layout className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">{t('history.spreads')}</span>
            </TabsTrigger>
            <TabsTrigger value="guide-chats" className="text-xs px-1">
              <MessageSquare className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">{t('history.guideChats')}</span>
            </TabsTrigger>
            <TabsTrigger value="mentor-chats" className="text-xs px-1">
              <Calendar className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">{t('history.mentorChats')}</span>
            </TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[calc(100vh-200px)]">
            <TabsContent value="card-of-day" className="mt-0">
              {renderHistoryList(cardOfDayHistory)}
            </TabsContent>

            <TabsContent value="spreads" className="mt-0">
              {renderHistoryList(spreadsHistory)}
            </TabsContent>

            <TabsContent value="guide-chats" className="mt-0">
              {renderHistoryList(guideConversations)}
            </TabsContent>

            <TabsContent value="mentor-chats" className="mt-0">
              {renderHistoryList(mentorConversations)}
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </div>
    </motion.div>
  );
}

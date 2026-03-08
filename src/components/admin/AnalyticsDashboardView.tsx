import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  BookOpen, 
  TrendingUp,
  RefreshCw,
  Users,
  Sparkles,
  Sun,
  BarChart3,
  Image
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { format, subDays } from 'date-fns';
import { pl } from 'date-fns/locale';
import { spreads } from '@/data/spreads';
import { guides } from '@/data/guides';
import { useAppStatistics } from '@/hooks/useAppStatistics';
import { useLanguage } from '@/contexts/LanguageContext';

interface SessionStats {
  totalSessions: number;
  completedSessions: number;
  popularSpreads: Array<{ spreadId: string; count: number; name: string }>;
  popularGuides: Array<{ guideId: string; count: number; name: string }>;
  sessionsLast7Days: Array<{ date: string; count: number }>;
  cardOfDayStats: {
    total: number;
    savedToJournal: number;
    last7Days: Array<{ date: string; count: number }>;
  };
}

interface AnalyticsDashboardViewProps {
  onBack: () => void;
}

type AnalyticsTab = 'overview' | 'users' | 'sessions' | 'trends';

export function AnalyticsDashboardView({ onBack }: AnalyticsDashboardViewProps) {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<AnalyticsTab>('overview');
  const [sessionStats, setSessionStats] = useState<SessionStats | null>(null);
  const [isLoadingSessionStats, setIsLoadingSessionStats] = useState(true);
  
  // Use existing app statistics hook
  const { statistics: appStats, isLoading: isLoadingAppStats, fetchStatistics } = useAppStatistics();

  useEffect(() => {
    fetchStatistics();
    fetchSessionStats();
  }, []);

  const fetchSessionStats = async () => {
    setIsLoadingSessionStats(true);
    try {
      // Fetch spread sessions
      const { data: sessions, error: sessionsError } = await supabase
        .from('spread_sessions')
        .select('id, spread_id, spread_name, guide_id, is_completed, created_at');

      if (sessionsError) throw sessionsError;

      // Fetch card of day history
      const { data: cardOfDay, error: codError } = await supabase
        .from('card_of_day_history')
        .select('id, drawn_at, saved_to_journal');

      if (codError) throw codError;

      // Process sessions data
      const sessionsList = sessions || [];
      const completedSessions = sessionsList.filter(s => s.is_completed).length;

      // Popular spreads
      const spreadCounts: Record<string, number> = {};
      sessionsList.forEach(s => {
        const key = s.spread_id || s.spread_name;
        spreadCounts[key] = (spreadCounts[key] || 0) + 1;
      });
      
      const popularSpreads = Object.entries(spreadCounts)
        .map(([spreadId, count]) => {
          const spread = spreads.find(s => s.id === spreadId);
          return { spreadId, count, name: spread?.name || spreadId };
        })
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Popular guides (from sessions)
      const guideCounts: Record<string, number> = {};
      sessionsList.forEach(s => {
        if (s.guide_id) {
          guideCounts[s.guide_id] = (guideCounts[s.guide_id] || 0) + 1;
        }
      });
      
      const popularGuides = Object.entries(guideCounts)
        .map(([guideId, count]) => {
          const guide = guides.find(g => g.id === guideId);
          return { guideId, count, name: guide?.name || guideId };
        })
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Sessions last 7 days
      const sessionsLast7Days: Array<{ date: string; count: number }> = [];
      for (let i = 6; i >= 0; i--) {
        const date = subDays(new Date(), i);
        const dateStr = format(date, 'yyyy-MM-dd');
        const count = sessionsList.filter(s => 
          s.created_at && format(new Date(s.created_at), 'yyyy-MM-dd') === dateStr
        ).length;
        sessionsLast7Days.push({ date: dateStr, count });
      }

      // Card of day stats
      const codList = cardOfDay || [];
      const savedToJournal = codList.filter(c => c.saved_to_journal).length;
      
      const codLast7Days: Array<{ date: string; count: number }> = [];
      for (let i = 6; i >= 0; i--) {
        const date = subDays(new Date(), i);
        const dateStr = format(date, 'yyyy-MM-dd');
        const count = codList.filter(c => 
          c.drawn_at && format(new Date(c.drawn_at), 'yyyy-MM-dd') === dateStr
        ).length;
        codLast7Days.push({ date: dateStr, count });
      }

      setSessionStats({
        totalSessions: sessionsList.length,
        completedSessions,
        popularSpreads,
        popularGuides,
        sessionsLast7Days,
        cardOfDayStats: {
          total: codList.length,
          savedToJournal,
          last7Days: codLast7Days
        }
      });
    } catch (error) {
      console.error('Error fetching session stats:', error);
      toast({
        title: t('admin.common.error'),
        description: t('admin.analytics.fetchError'),
        variant: 'destructive'
      });
    } finally {
      setIsLoadingSessionStats(false);
    }
  };

  const handleRefresh = () => {
    fetchStatistics();
    fetchSessionStats();
  };

  const renderChart = (data: Array<{ date: string; count: number }>, color: string = 'bg-gold/60') => {
    const maxCount = Math.max(...data.map(d => d.count), 1);
    return (
      <div className="flex items-end gap-2 h-24">
        {data.map((day, idx) => {
          const height = (day.count / maxCount) * 100;
          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[0.625rem] text-gold font-display">{day.count}</span>
              <div 
                className={cn("w-full rounded-t transition-all", color)}
                style={{ height: `${Math.max(height, 4)}%` }}
              />
              <span className="text-[0.625rem] text-muted-foreground">
                {format(new Date(day.date), 'EEE', { locale: pl })}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  const isLoading = isLoadingAppStats || isLoadingSessionStats;

  return (
    <div className="min-h-screen pb-24">
      <PageHeader 
        title={t('admin.analytics.title')} 
        onBack={onBack}
      />

      <ScrollArea className="h-[calc(100vh-120px)]">
        <div className="px-4 space-y-4">
          {/* Refresh Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleRefresh}
              variant="ghost"
              size="sm"
              disabled={isLoading}
            >
              <RefreshCw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
              {t('admin.analytics.refresh')}
            </Button>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as AnalyticsTab)}>
              <TabsList className="w-full bg-card/50 border border-gold/20 grid grid-cols-4">
                <TabsTrigger value="overview" className="data-[state=active]:bg-gold/20 text-xs">
                  <BarChart3 className="w-3 h-3 mr-1" />
                  {t('admin.analytics.overview')}
                </TabsTrigger>
                <TabsTrigger value="users" className="data-[state=active]:bg-gold/20 text-xs">
                  <Users className="w-3 h-3 mr-1" />
                  {t('admin.analytics.users')}
                </TabsTrigger>
                <TabsTrigger value="sessions" className="data-[state=active]:bg-gold/20 text-xs">
                  <BookOpen className="w-3 h-3 mr-1" />
                  {t('admin.analytics.sessions')}
                </TabsTrigger>
                <TabsTrigger value="trends" className="data-[state=active]:bg-gold/20 text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {t('admin.analytics.trends')}
                </TabsTrigger>
              </TabsList>

              {/* OVERVIEW TAB */}
              <TabsContent value="overview" className="mt-4 space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <Users className="w-6 h-6 mx-auto text-gold mb-2" />
                    <p className="text-2xl font-display text-gold">{appStats?.users.total || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.totalUsers')}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <BookOpen className="w-6 h-6 mx-auto text-cosmic mb-2" />
                    <p className="text-2xl font-display text-cosmic">{sessionStats?.totalSessions || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.spreadSessions')}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <BookOpen className="w-6 h-6 mx-auto text-mystic mb-2" />
                    <p className="text-2xl font-display text-mystic">{appStats?.journal.total || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.journalEntries')}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <Sun className="w-6 h-6 mx-auto text-yellow-400 mb-2" />
                    <p className="text-2xl font-display text-yellow-400">{sessionStats?.cardOfDayStats.total || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.cardOfDay')}</p>
                  </div>
                </div>

                {/* Completion Rate */}
                {sessionStats && sessionStats.totalSessions > 0 && (
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{t('admin.analytics.completionRate')}</span>
                      <span className="text-gold font-display">
                        {Math.round((sessionStats.completedSessions / sessionStats.totalSessions) * 100)}%
                      </span>
                    </div>
                    <Progress 
                      value={(sessionStats.completedSessions / sessionStats.totalSessions) * 100} 
                      className="h-2" 
                    />
                  </div>
                )}

                {/* Popular Guides - Single consolidated list */}
                {sessionStats && sessionStats.popularGuides.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                      {t('admin.analytics.popularGuides')}
                    </h3>
                    <div className="space-y-2">
                      {sessionStats.popularGuides.map((guide, idx) => {
                        const guideData = guides.find(g => g.id === guide.guideId);
                        return (
                          <div 
                            key={guide.guideId}
                            className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-gold/10"
                          >
                            <span className="text-lg font-display text-gold">{idx + 1}.</span>
                            {guideData?.avatarImage && (
                              <img 
                                src={guideData.avatarImage} 
                                alt="" 
                                className="w-8 h-8 rounded-full" 
                              />
                            )}
                            <span className="flex-1 text-sm truncate">{guide.name}</span>
                            <span className="text-gold font-display">{guide.count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* USERS TAB */}
              <TabsContent value="users" className="mt-4 space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <Users className="w-6 h-6 mx-auto text-gold mb-2" />
                    <p className="text-2xl font-display text-gold">{appStats?.users.total || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.total')}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <Sparkles className="w-6 h-6 mx-auto text-yellow-400 mb-2" />
                    <p className="text-2xl font-display text-yellow-400">{guides.length}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.guides')}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                  <Image className="w-6 h-6 mx-auto text-mystic mb-2" />
                  <p className="text-2xl font-display text-mystic">{appStats?.cards.totalGenerated || 0}</p>
                  <p className="text-xs text-muted-foreground">{t('admin.analytics.generatedImages')}</p>
                </div>

                {/* User activity from app statistics */}
                {appStats && appStats.journal.last7Days && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                      {t('admin.analytics.journalLast7Days')}
                    </h3>
                    <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                      {renderChart(appStats.journal.last7Days, 'bg-cosmic/60')}
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* SESSIONS TAB */}
              <TabsContent value="sessions" className="mt-4 space-y-6">
                {/* Session Stats Cards */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <BookOpen className="w-6 h-6 mx-auto text-gold mb-2" />
                    <p className="text-2xl font-display text-gold">{sessionStats?.totalSessions || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.allSessions')}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <Sparkles className="w-6 h-6 mx-auto text-green-400 mb-2" />
                    <p className="text-2xl font-display text-green-400">{sessionStats?.completedSessions || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.completedSessions')}</p>
                  </div>
                </div>

                {/* Card of Day Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <Sun className="w-6 h-6 mx-auto text-yellow-400 mb-2" />
                    <p className="text-2xl font-display text-yellow-400">{sessionStats?.cardOfDayStats.total || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.cardOfDayTotal')}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center">
                    <BookOpen className="w-6 h-6 mx-auto text-cosmic mb-2" />
                    <p className="text-2xl font-display text-cosmic">{sessionStats?.cardOfDayStats.savedToJournal || 0}</p>
                    <p className="text-xs text-muted-foreground">{t('admin.analytics.savedToJournal')}</p>
                  </div>
                </div>

                {/* Popular Spreads */}
                {sessionStats && sessionStats.popularSpreads.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                      {t('admin.analytics.popularSpreads')}
                    </h3>
                    <div className="space-y-2">
                      {sessionStats.popularSpreads.map((spread, idx) => (
                        <div 
                          key={spread.spreadId}
                          className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-gold/10"
                        >
                          <span className="text-lg font-display text-gold">{idx + 1}.</span>
                          <span className="flex-1 text-sm truncate">{spread.name}</span>
                          <span className="text-gold font-display">{spread.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* TRENDS TAB */}
              <TabsContent value="trends" className="mt-4 space-y-6">
                {/* Sessions Chart */}
                {sessionStats && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                      {t('admin.analytics.sessionsLast7Days')}
                    </h3>
                    <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                      {renderChart(sessionStats.sessionsLast7Days, 'bg-gold/60')}
                    </div>
                  </div>
                )}

                {/* Card of Day Chart */}
                {sessionStats && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                      {t('admin.analytics.cardOfDayLast7Days')}
                    </h3>
                    <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                      {renderChart(sessionStats.cardOfDayStats.last7Days, 'bg-yellow-400/60')}
                    </div>
                  </div>
                )}

                {/* Journal Entries Chart */}
                {appStats && appStats.journal.last7Days && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                      {t('admin.analytics.journalLast7Days')}
                    </h3>
                    <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                      {renderChart(appStats.journal.last7Days, 'bg-cosmic/60')}
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

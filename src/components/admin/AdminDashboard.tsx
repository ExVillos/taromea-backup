import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  RefreshCw,
  ArrowUpRight,
  Flag,
  ThumbsDown,
  Sparkles,
  GraduationCap,
  Bug
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { AdminDashboardSkeleton } from './AdminDashboardSkeleton';

interface DashboardStats {
  users: {
    total: number;
    new24h: number;
    active7d: number;
  };
  sessions: {
    today: number;
    pending: number;
    completed: number;
  };
  mentors: {
    total: number;
    active: number;
    bookingsToday: number;
  };
  content: {
    articles: number;
    drafts: number;
    scheduled: number;
  };
  alerts: {
    reports: number;
    negativeFeedback: number;
    pendingReviews: number;
    bugReports: number;
  };
}

interface AdminDashboardProps {
  onBack: () => void;
  onNavigate: (view: string) => void;
}

export function AdminDashboard({ onBack, onNavigate }: AdminDashboardProps) {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState<Array<{
    type: string;
    title: string;
    time: string;
    icon: React.ReactNode;
    color: string;
  }>>([]);

  const fetchDashboardData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Fetch all stats in parallel
      const [
        usersResult,
        journalResult,
        mentorProfilesResult,
        bookingsResult,
        contentResult,
        reportsResult,
        feedbackResult,
        reviewsResult,
        bugReportsResult
      ] = await Promise.all([
        supabase.from('profiles').select('id, created_at', { count: 'exact' }),
        supabase.from('journal_entries').select('id, created_at', { count: 'exact' }),
        supabase.from('mentor_profiles').select('id, is_active', { count: 'exact' }),
        supabase.from('mentor_bookings').select('id, status, scheduled_at', { count: 'exact' }),
        supabase.from('cms_content').select('id, status', { count: 'exact' }),
        supabase.from('message_reports').select('id', { count: 'exact' }).eq('status', 'pending'),
        supabase.from('ai_feedback').select('id', { count: 'exact' }).eq('helpful', false).eq('reviewed', false),
        supabase.from('guide_reviews').select('id', { count: 'exact' }).eq('is_approved', false),
        supabase.from('bug_reports').select('id', { count: 'exact' }).eq('status', 'new')
      ]);

      const now = new Date();
      const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      const todayStart = new Date(now.setHours(0, 0, 0, 0));

      const users = usersResult.data || [];
      const newUsers24h = users.filter(u => new Date(u.created_at) > yesterday).length;

      const mentors = mentorProfilesResult.data || [];
      const activeMentors = mentors.filter(m => m.is_active).length;

      const bookings = bookingsResult.data || [];
      const todayBookings = bookings.filter(b => new Date(b.scheduled_at) >= todayStart).length;
      const pendingBookings = bookings.filter(b => b.status === 'pending').length;
      const completedBookings = bookings.filter(b => b.status === 'completed').length;

      const content = contentResult.data || [];
      const publishedContent = content.filter(c => c.status === 'published').length;
      const draftContent = content.filter(c => c.status === 'draft').length;
      const scheduledContent = content.filter(c => c.status === 'scheduled').length;

      const journalEntries = journalResult.data || [];
      const todayEntries = journalEntries.filter(e => new Date(e.created_at) >= todayStart).length;

      setStats({
        users: {
          total: usersResult.count || 0,
          new24h: newUsers24h,
          active7d: users.filter(u => new Date(u.created_at) > weekAgo).length
        },
        sessions: {
          today: todayEntries,
          pending: pendingBookings,
          completed: completedBookings
        },
        mentors: {
          total: mentorProfilesResult.count || 0,
          active: activeMentors,
          bookingsToday: todayBookings
        },
        content: {
          articles: publishedContent,
          drafts: draftContent,
          scheduled: scheduledContent
        },
        alerts: {
          reports: reportsResult.count || 0,
          negativeFeedback: feedbackResult.count || 0,
          pendingReviews: reviewsResult.count || 0,
          bugReports: bugReportsResult.count || 0
        }
      });

      // Build recent activity
      const activities: typeof recentActivity = [];
      
      if (reportsResult.count && reportsResult.count > 0) {
        activities.push({
          type: 'report',
          title: `${reportsResult.count} ${t('admin.dashboard.messageReports')}`,
          time: t('admin.dashboard.needsReview'),
          icon: <Flag className="w-4 h-4" />,
          color: 'text-red-400'
        });
      }
      
      if (feedbackResult.count && feedbackResult.count > 0) {
        activities.push({
          type: 'feedback',
          title: `${feedbackResult.count} ${t('admin.dashboard.negativeFeedback')}`,
          time: t('admin.dashboard.toReview'),
          icon: <ThumbsDown className="w-4 h-4" />,
          color: 'text-yellow-400'
        });
      }

      if (reviewsResult.count && reviewsResult.count > 0) {
        activities.push({
          type: 'reviews',
          title: `${reviewsResult.count} ${t('admin.dashboard.pendingReviews')}`,
          time: t('admin.dashboard.awaiting'),
          icon: <Star className="w-4 h-4" />,
          color: 'text-yellow-400'
        });
      }

      if (bugReportsResult.count && bugReportsResult.count > 0) {
        activities.push({
          type: 'bug-reports',
          title: `${bugReportsResult.count} ${t('admin.dashboard.bugReports')}`,
          time: t('admin.dashboard.needsReview'),
          icon: <Bug className="w-4 h-4" />,
          color: 'text-orange-400'
        });
      }

      if (newUsers24h > 0) {
        activities.push({
          type: 'users',
          title: `${newUsers24h} ${t('admin.dashboard.newUsers')}`,
          time: t('admin.dashboard.last24h'),
          icon: <Users className="w-4 h-4" />,
          color: 'text-green-400'
        });
      }

      setRecentActivity(activities);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast({
        title: t('common.error'),
        description: t('admin.dashboard.fetchError'),
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast, t]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const totalAlerts = useMemo(() => 
    stats ? (stats.alerts.reports + stats.alerts.negativeFeedback + stats.alerts.pendingReviews + stats.alerts.bugReports) : 0,
    [stats]
  );

  const handleActivityClick = useCallback((type: string) => {
    switch (type) {
      case 'report': onNavigate('message-reports'); break;
      case 'feedback': onNavigate('feedback-moderation'); break;
      case 'reviews': onNavigate('guide-reviews'); break;
      case 'users': onNavigate('users'); break;
      case 'bug-reports': onNavigate('bug-reports'); break;
    }
  }, [onNavigate]);

  return (
    <div className="flex-1">
      <PageHeader 
        title={t('admin.dashboard.title')} 
        onBack={onBack}
      />

      <ScrollArea className="h-[calc(100vh-120px)]">
        <div className="px-4 space-y-6">
          {isLoading ? (
            <AdminDashboardSkeleton />
          ) : stats ? (
            <>
              {/* Alerts Banner */}
              {totalAlerts > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display text-foreground text-sm">
                        {totalAlerts} {t('admin.dashboard.alertsNeedAttention')}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {t('admin.dashboard.alertsDescription')}
                      </p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-red-400 hover:text-red-300"
                      onClick={() => onNavigate('message-reports')}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-xl bg-card/50 border border-gold/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Users className="w-5 h-5 text-gold" />
                    {stats.users.new24h > 0 && (
                      <Badge variant="secondary" className="bg-green-500/20 text-green-400 text-[0.625rem]">
                        +{stats.users.new24h}
                      </Badge>
                    )}
                  </div>
                  <p className="text-2xl font-display text-foreground">{stats.users.total}</p>
                  <p className="text-xs text-muted-foreground">{t('admin.dashboard.users')}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.05 }}
                  className="p-4 rounded-xl bg-card/50 border border-gold/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <GraduationCap className="w-5 h-5 text-emerald-400" />
                    <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-400 text-[0.625rem]">
                      {stats.mentors.active} {t('admin.dashboard.activeMentors')}
                    </Badge>
                  </div>
                  <p className="text-2xl font-display text-foreground">{stats.mentors.total}</p>
                  <p className="text-xs text-muted-foreground">{t('admin.dashboard.mentors')}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="p-4 rounded-xl bg-card/50 border border-gold/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <BookOpen className="w-5 h-5 text-cosmic" />
                    <Badge variant="secondary" className="bg-cosmic/20 text-cosmic text-[0.625rem]">
                      {t('admin.dashboard.todayLabel')}: {stats.sessions.today}
                    </Badge>
                  </div>
                  <p className="text-2xl font-display text-foreground">{stats.sessions.completed}</p>
                  <p className="text-xs text-muted-foreground">{t('admin.dashboard.sessionsCompleted')}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15 }}
                  className="p-4 rounded-xl bg-card/50 border border-gold/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Sparkles className="w-5 h-5 text-mystic" />
                    {stats.content.drafts > 0 && (
                      <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400 text-[0.625rem]">
                        {stats.content.drafts} {t('admin.dashboard.drafts')}
                      </Badge>
                    )}
                  </div>
                  <p className="text-2xl font-display text-foreground">{stats.content.articles}</p>
                  <p className="text-xs text-muted-foreground">{t('admin.dashboard.articles')}</p>
                </motion.div>
              </div>

              {/* Mentor Bookings Status */}
              <div className="space-y-3">
                <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                  {t('admin.dashboard.mentorBookings')}
                </h3>
                <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gold" />
                      <span className="text-sm text-foreground">{t('admin.dashboard.todayBookings')}</span>
                    </div>
                    <span className="text-lg font-display text-gold">{stats.mentors.bookingsToday}</span>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-yellow-400" />
                      <span className="text-muted-foreground">{stats.sessions.pending} {t('admin.dashboard.pending')}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-green-400" />
                      <span className="text-muted-foreground">{stats.sessions.completed} {t('admin.dashboard.completed')}</span>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="w-full text-gold hover:bg-gold/10"
                    onClick={() => onNavigate('bookings')}
                  >
                    {t('admin.dashboard.viewAllBookings')}
                    <ArrowUpRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

              {/* Recent Activity / Alerts */}
              {recentActivity.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                    {t('admin.dashboard.needsAttention')}
                  </h3>
                  <div className="space-y-2">
                    {recentActivity.map((activity, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={() => handleActivityClick(activity.type)}
                        className="flex items-center gap-3 p-3 rounded-xl bg-card/50 border border-gold/10 cursor-pointer hover:border-gold/30 transition-all"
                      >
                        <div className={cn("w-8 h-8 rounded-full bg-card flex items-center justify-center", activity.color)}>
                          {activity.icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-foreground">{activity.title}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="space-y-3">
                <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                  {t('admin.dashboard.quickActions')}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant="outline" 
                    className="border-gold/20 hover:bg-gold/10"
                    onClick={() => onNavigate('users')}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    {t('admin.dashboard.users')}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-gold/20 hover:bg-gold/10"
                    onClick={() => onNavigate('mentors-admin')}
                  >
                    <GraduationCap className="w-4 h-4 mr-2" />
                    {t('admin.dashboard.mentors')}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-gold/20 hover:bg-gold/10"
                    onClick={() => onNavigate('content-management')}
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    {t('admin.dashboard.content')}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-gold/20 hover:bg-gold/10"
                    onClick={() => onNavigate('statistics')}
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    {t('admin.dashboard.analytics')}
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <Button onClick={fetchDashboardData} variant="mystical" className="w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              {t('admin.dashboard.refresh')}
            </Button>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

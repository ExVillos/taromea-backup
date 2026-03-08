import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format, Locale } from 'date-fns';
import { pl, enUS, de, nl, ru, uk, pt, it, es, fr, sv, nb } from 'date-fns/locale';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Bug, 
  Zap, 
  Gauge, 
  Lightbulb, 
  HelpCircle, 
  Trash2,
  ChevronDown,
  ChevronUp,
  Monitor,
  Calendar,
  User
} from 'lucide-react';
import { useBugReports, BugCategory, BugStatus } from '@/hooks/useBugReports';
import { supabase } from '@/integrations/supabase/client';
import { Skeleton } from '@/components/ui/skeleton';
import { useLanguage, Language } from '@/contexts/LanguageContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface BugReportsViewProps {
  onBack: () => void;
}

const categoryIcons: Record<BugCategory, React.ReactNode> = {
  ui_bug: <Bug className="w-4 h-4" />,
  crash: <Zap className="w-4 h-4" />,
  performance: <Gauge className="w-4 h-4" />,
  feature: <Lightbulb className="w-4 h-4" />,
  other: <HelpCircle className="w-4 h-4" />
};

const statusColors: Record<BugStatus, string> = {
  new: 'bg-blue-500/20 text-blue-400',
  reviewing: 'bg-yellow-500/20 text-yellow-400',
  resolved: 'bg-green-500/20 text-green-400',
  closed: 'bg-gray-500/20 text-gray-400'
};

const dateLocales: Record<Language, Locale> = {
  pl, en: enUS, de, nl, ru, uk, pt, it, es, fr, sv, no: nb
};

export function BugReportsView({ onBack }: BugReportsViewProps) {
  const { t, language } = useLanguage();
  const dateLocale = dateLocales[language] || dateLocales.pl;
  const { reports, isLoading, fetchAllReports, updateReportStatus, deleteReport } = useBugReports();
  const [filterStatus, setFilterStatus] = useState<BugStatus | 'all'>('all');
  const [filterCategory, setFilterCategory] = useState<BugCategory | 'all'>('all');
  const [expandedReport, setExpandedReport] = useState<string | null>(null);
  const [adminNotes, setAdminNotes] = useState<Record<string, string>>({});
  const [userProfiles, setUserProfiles] = useState<Record<string, string>>({});
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Fetch reports on mount and when filters change
  useEffect(() => {
    const filters: { status?: BugStatus; category?: BugCategory } = {};
    if (filterStatus !== 'all') filters.status = filterStatus;
    if (filterCategory !== 'all') filters.category = filterCategory;
    fetchAllReports(filters);
  }, [filterStatus, filterCategory, fetchAllReports]);

  // Fetch user profiles for reporter names
  useEffect(() => {
    const fetchUserProfiles = async () => {
      const userIds = [...new Set(reports.map(r => r.user_id))];
      if (userIds.length === 0) return;

      const { data } = await supabase
        .from('profiles')
        .select('user_id, display_name')
        .in('user_id', userIds);

      if (data) {
        const profiles: Record<string, string> = {};
        data.forEach(p => {
          profiles[p.user_id] = p.display_name || t('admin.bugReports.user');
        });
        setUserProfiles(profiles);
      }
    };

    fetchUserProfiles();
  }, [reports]);

  const handleStatusChange = async (reportId: string, newStatus: BugStatus) => {
    await updateReportStatus(reportId, newStatus, adminNotes[reportId]);
  };

  const handleDeleteConfirm = async () => {
    if (deleteConfirm) {
      await deleteReport(deleteConfirm);
      setDeleteConfirm(null);
    }
  };

  const toggleExpanded = (reportId: string) => {
    setExpandedReport(prev => prev === reportId ? null : reportId);
  };

  const stats = {
    total: reports.length,
    new: reports.filter(r => r.status === 'new').length,
    reviewing: reports.filter(r => r.status === 'reviewing').length,
    resolved: reports.filter(r => r.status === 'resolved').length
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.bugReports.title')} onBack={onBack} />

      <ScrollArea className="h-[calc(100vh-120px)]">
        <div className="px-4 space-y-4">
          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-2">
            <div className="p-3 rounded-xl bg-card/50 border border-border text-center">
              <p className="text-lg font-display text-foreground">{stats.total}</p>
              <p className="text-[0.625rem] text-muted-foreground">{t('admin.bugReports.all')}</p>
            </div>
            <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-center">
              <p className="text-lg font-display text-primary">{stats.new}</p>
              <p className="text-[0.625rem] text-primary/70">{t('admin.bugReports.statusNew')}</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
              <p className="text-lg font-display text-amber-400">{stats.reviewing}</p>
              <p className="text-[0.625rem] text-amber-400/70">{t('admin.bugReports.statusReviewing')}</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
              <p className="text-lg font-display text-emerald-400">{stats.resolved}</p>
              <p className="text-[0.625rem] text-emerald-400/70">{t('admin.bugReports.statusResolved')}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as BugStatus | 'all')}>
              <SelectTrigger className="flex-1 bg-card/50 border-border">
                <SelectValue placeholder={t('admin.bugReports.status')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('admin.bugReports.allStatuses')}</SelectItem>
                <SelectItem value="new">{t('admin.bugReports.statusNew')}</SelectItem>
                <SelectItem value="reviewing">{t('admin.bugReports.statusReviewing')}</SelectItem>
                <SelectItem value="resolved">{t('admin.bugReports.statusResolved')}</SelectItem>
                <SelectItem value="closed">{t('admin.bugReports.statusClosed')}</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterCategory} onValueChange={(v) => setFilterCategory(v as BugCategory | 'all')}>
              <SelectTrigger className="flex-1 bg-card/50 border-border">
                <SelectValue placeholder={t('admin.bugReports.category')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('admin.bugReports.allCategories')}</SelectItem>
                <SelectItem value="ui_bug">{t('admin.bugReports.categoryUiBug')}</SelectItem>
                <SelectItem value="crash">{t('admin.bugReports.categoryCrash')}</SelectItem>
                <SelectItem value="performance">{t('admin.bugReports.categoryPerformance')}</SelectItem>
                <SelectItem value="feature">{t('admin.bugReports.categoryFeature')}</SelectItem>
                <SelectItem value="other">{t('admin.bugReports.categoryOther')}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reports List */}
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i}>
                  <Skeleton className="h-24 w-full rounded-xl" />
                </div>
              ))}
            </div>
          ) : reports.length === 0 ? (
            <div className="text-center py-12">
              <Bug className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground">{t('admin.bugReports.noReports')}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reports.map((report, idx) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-xl bg-card/50 border border-border overflow-hidden"
                >
                  {/* Report Header */}
                  <div 
                    className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => toggleExpanded(report.id)}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-card flex items-center justify-center shrink-0">
                          {categoryIcons[report.category]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground text-sm truncate">
                            {report.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <Badge variant="secondary" className={statusColors[report.status]}>
                              {t(`admin.bugReports.status${report.status.charAt(0).toUpperCase() + report.status.slice(1)}`)}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {t(`admin.bugReports.category${report.category.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}`)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(report.created_at), 'd MMM', { locale: dateLocale })}
                        </span>
                        {expandedReport === report.id ? (
                          <ChevronUp className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {expandedReport === report.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-border"
                    >
                      <div className="p-4 space-y-4">
                        {/* Description */}
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">{t('admin.bugReports.description')}</p>
                          <p className="text-sm text-foreground whitespace-pre-wrap">
                            {report.description}
                          </p>
                        </div>

                        {/* Meta info */}
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <User className="w-3 h-3" />
                            <span>{userProfiles[report.user_id] || t('common.loading')}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            <span>{format(new Date(report.created_at), 'dd.MM.yyyy HH:mm', { locale: dateLocale })}</span>
                          </div>
                          {report.current_route && (
                            <div className="flex items-center gap-2 text-muted-foreground col-span-2">
                              <Monitor className="w-3 h-3" />
                              <span className="truncate">{report.current_route}</span>
                            </div>
                          )}
                        </div>

                        {/* Admin Notes */}
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">{t('admin.bugReports.adminNotes')}</p>
                          <Textarea
                            value={adminNotes[report.id] ?? report.admin_notes ?? ''}
                            onChange={(e) => setAdminNotes(prev => ({ ...prev, [report.id]: e.target.value }))}
                            placeholder={t('admin.bugReports.addNote')}
                            className="bg-card/50 border-border min-h-[60px] text-sm"
                          />
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <Select 
                            value={report.status} 
                            onValueChange={(v) => handleStatusChange(report.id, v as BugStatus)}
                          >
                            <SelectTrigger className="w-[140px] bg-card border-border h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new">{t('admin.bugReports.statusNew')}</SelectItem>
                              <SelectItem value="reviewing">{t('admin.bugReports.statusReviewing')}</SelectItem>
                              <SelectItem value="resolved">{t('admin.bugReports.statusResolved')}</SelectItem>
                              <SelectItem value="closed">{t('admin.bugReports.statusClosed')}</SelectItem>
                            </SelectContent>
                          </Select>

                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => setDeleteConfirm(report.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.bugReports.deleteConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.bugReports.deleteConfirmDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-destructive hover:bg-destructive/90"
            >
              {t('common.delete')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

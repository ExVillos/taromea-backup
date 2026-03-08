import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Ban,
  Flag, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Trash2, 
  User, 
  Clock,
  AlertTriangle,
  Filter
} from 'lucide-react';
import { UserProfileDialog } from '@/components/profile/UserProfileDialog';
import { PageHeader } from '@/components/PageHeader';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
import { useMessageReports, MessageReport } from '@/hooks/useMessageReports';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { pl, enUS } from 'date-fns/locale';
import { censorProfanity } from '@/lib/profanityFilter';

interface MessageReportsViewProps {
  onBack: () => void;
}

export function MessageReportsView({ onBack }: MessageReportsViewProps) {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { reports, loading, stats, fetchReports, updateReportStatus, deleteReport } = useMessageReports();
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedReport, setSelectedReport] = useState<MessageReport | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showBlockConfirm, setShowBlockConfirm] = useState(false);
  const [showBlockOptions, setShowBlockOptions] = useState(false);
  const [blockDuration, setBlockDuration] = useState<string>('permanent');
  const [reportToDelete, setReportToDelete] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);
  const [blocking, setBlocking] = useState(false);
  const [profileUserId, setProfileUserId] = useState<string | null>(null);
  const [showUserProfile, setShowUserProfile] = useState(false);
  
  const dateLocale = language === 'pl' ? pl : enUS;

  const getReasonLabel = (reason: string): string => {
    if (reason === 'pedobear') return 'PedoBear';
    return t(`admin.messageReports.reason${reason.charAt(0).toUpperCase() + reason.slice(1).replace(/_/g, '')}`) || reason;
  };

  const getStatusLabel = (status: string): string => {
    return t(`admin.messageReports.status${status.charAt(0).toUpperCase() + status.slice(1).replace(/_/g, '')}`) || status;
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-500';
      case 'reviewed': return 'bg-blue-500/20 text-blue-500';
      case 'action_taken': return 'bg-green-500/20 text-green-500';
      case 'dismissed': return 'bg-muted text-muted-foreground';
      default: return '';
    }
  };
  
  const calculateExpiresAt = (duration: string): string | null => {
    if (duration === 'permanent') return null;
    
    const now = new Date();
    switch (duration) {
      case '24h': return new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
      case '7d': return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();
      case '30d': return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
      default: return null;
    }
  };

  useEffect(() => {
    fetchReports(statusFilter === 'all' ? undefined : statusFilter);
  }, [statusFilter, fetchReports]);

  const handleStatusUpdate = async (status: 'reviewed' | 'action_taken' | 'dismissed') => {
    if (!selectedReport) return;
    
    setUpdating(true);
    const { error } = await updateReportStatus(selectedReport.id, status, adminNotes || undefined);
    setUpdating(false);

    if (error) {
      toast.error(t('admin.messageReports.error'));
    } else {
      toast.success(t('admin.messageReports.updated'));
      setSelectedReport(null);
      setAdminNotes('');
    }
  };

  const handleDelete = async () => {
    if (!reportToDelete) return;

    const { error } = await deleteReport(reportToDelete);
    setShowDeleteConfirm(false);
    setReportToDelete(null);

    if (error) {
      toast.error(t('admin.messageReports.error'));
    } else {
      toast.success(t('admin.messageReports.deleted'));
      if (selectedReport?.id === reportToDelete) {
        setSelectedReport(null);
      }
    }
  };

  const handleBlockUser = async () => {
    if (!selectedReport || !user) return;

    setBlocking(true);
    try {
      const expiresAt = calculateExpiresAt(blockDuration);
      const durationLabel = blockDuration === 'permanent' 
        ? (language === 'pl' ? 'permanentnie' : 'permanently')
        : blockDuration;
      
      // Block the reported user with duration
      const { error: blockError } = await supabase
        .from('blocked_users')
        .insert({
          user_id: user.id,
          blocked_user_id: selectedReport.reported_user_id,
          reason: `Zablokowany z powodu zgłoszenia: ${getReasonLabel(selectedReport.reason)}`,
          expires_at: expiresAt,
          blocked_by: user.id,
          is_admin_block: true,
          block_type: blockDuration
        });

      if (blockError) throw blockError;

      // Update report status to action_taken
      const notesWithBlock = adminNotes
        ? `${adminNotes}\n\n[Użytkownik zablokowany przez admina (${durationLabel})]`
        : `[Użytkownik zablokowany przez admina (${durationLabel})]`;
      
      await updateReportStatus(selectedReport.id, 'action_taken', notesWithBlock);
      
      toast.success(t('admin.messageReports.userBlocked'));
      setShowBlockConfirm(false);
      setShowBlockOptions(false);
      setSelectedReport(null);
      setAdminNotes('');
      setBlockDuration('permanent');
    } catch (err) {
      console.error('Error blocking user:', err);
      toast.error(t('admin.messageReports.error'));
    } finally {
      setBlocking(false);
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), 'PPp', { locale: dateLocale });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.messageReports.title')} onBack={onBack} />

      <div className="px-4 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          <Card className="bg-yellow-500/10 border-yellow-500/20">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold text-yellow-500">{stats.pending}</div>
              <div className="text-xs text-muted-foreground">{t('admin.messageReports.statsPending')}</div>
            </CardContent>
          </Card>
          <Card className="bg-blue-500/10 border-blue-500/20">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold text-blue-500">{stats.reviewed}</div>
              <div className="text-xs text-muted-foreground">{t('admin.messageReports.statsReviewed')}</div>
            </CardContent>
          </Card>
          <Card className="bg-green-500/10 border-green-500/20">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold text-green-500">{stats.actionTaken}</div>
              <div className="text-xs text-muted-foreground">{t('admin.messageReports.statsActionTaken')}</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold">{stats.total}</div>
              <div className="text-xs text-muted-foreground">{t('admin.messageReports.statsTotal')}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('admin.messageReports.filterAll')}</SelectItem>
              <SelectItem value="pending">{t('admin.messageReports.filterPending')}</SelectItem>
              <SelectItem value="reviewed">{t('admin.messageReports.filterReviewed')}</SelectItem>
              <SelectItem value="action_taken">{t('admin.messageReports.filterActionTaken')}</SelectItem>
              <SelectItem value="dismissed">{t('admin.messageReports.filterDismissed')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Reports list */}
        <div>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
            </div>
          ) : reports.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Flag className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>{t('admin.messageReports.noReports')}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reports.map((report) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-colors cursor-pointer"
                  onClick={() => {
                    setSelectedReport(report);
                    setAdminNotes(report.admin_notes || '');
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getStatusColor(report.status)}>
                          {getStatusLabel(report.status)}
                        </Badge>
                        <Badge variant="outline">
                          {getReasonLabel(report.reason)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-muted-foreground">
                          <User className="h-3 w-3 inline mr-1" />
                          {report.reported_user_name}
                        </span>
                        <span className="text-muted-foreground">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {formatDate(report.created_at)}
                        </span>
                      </div>
                      {report.description && (
                        <p className="text-sm text-muted-foreground mt-2 break-words">
                          {report.description}
                        </p>
                      )}
                    </div>
                    <AlertTriangle className={`h-5 w-5 shrink-0 ${
                      report.reason === 'threats' || report.reason === 'pedobear' || report.reason === 'hate_speech'
                        ? 'text-destructive'
                        : 'text-amber-500'
                    }`} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Report detail dialog */}
      <Dialog open={!!selectedReport} onOpenChange={(open) => !open && setSelectedReport(null)}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          {selectedReport && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Flag className="h-5 w-5" />
                  {t('admin.messageReports.title')}
                </DialogTitle>
                <DialogDescription>
                  {formatDate(selectedReport.created_at)}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                {/* Status */}
                <div className="flex items-center gap-2">
                  <Badge className={getStatusColor(selectedReport.status)}>
                    {getStatusLabel(selectedReport.status)}
                  </Badge>
                  <Badge variant="outline">
                    {getReasonLabel(selectedReport.reason)}
                  </Badge>
                </div>

                {/* Users */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{t('admin.messageReports.reporter')}</p>
                    <p className="text-sm font-medium">{selectedReport.reporter_name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{t('admin.messageReports.reported')}</p>
                    <button
                      className="text-sm font-medium text-primary hover:underline cursor-pointer"
                      onClick={() => {
                        setProfileUserId(selectedReport.reported_user_id);
                        setShowUserProfile(true);
                      }}
                    >
                      {selectedReport.reported_user_name}
                    </button>
                  </div>
                </div>

                {/* Description */}
                {selectedReport.description && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{t('admin.messageReports.description')}</p>
                    <p className="text-sm bg-muted/50 p-3 rounded-lg whitespace-pre-line">
                      {selectedReport.description}
                    </p>
                  </div>
                )}

                {/* Message content */}
                {selectedReport.message_content && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{t('admin.messageReports.messageContent')}</p>
                    <p className="text-sm bg-muted/50 p-3 rounded-lg">
                      {censorProfanity(selectedReport.message_content)}
                    </p>
                  </div>
                )}

                {/* Admin notes */}
                <div>
                  <p className="text-xs text-muted-foreground mb-1">{t('admin.messageReports.adminNotes')}</p>
                  <Textarea
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder={t('admin.messageReports.adminNotesPlaceholder')}
                    className="min-h-[80px]"
                  />
                </div>
              </div>

              <DialogFooter className="flex-col sm:flex-row gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setReportToDelete(selectedReport.id);
                    setShowDeleteConfirm(true);
                  }}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  {t('admin.messageReports.deleteReport')}
                </Button>
                <div className="flex gap-2 flex-1 justify-end flex-wrap">
                  {/* Block user button - opens duration selection */}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      setBlockDuration('permanent');
                      setShowBlockOptions(true);
                    }}
                    disabled={updating || blocking}
                  >
                    <Ban className="h-4 w-4 mr-1" />
                    {t('admin.messageReports.blockUser')}
                  </Button>
                  
                  {selectedReport.status === 'pending' && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStatusUpdate('dismissed')}
                        disabled={updating}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        {t('admin.messageReports.dismiss')}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleStatusUpdate('reviewed')}
                        disabled={updating}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        {t('admin.messageReports.markReviewed')}
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleStatusUpdate('action_taken')}
                        disabled={updating}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        {t('admin.messageReports.takeAction')}
                      </Button>
                    </>
                  )}
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Block duration selection dialog */}
      <Dialog open={showBlockOptions} onOpenChange={setShowBlockOptions}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Ban className="h-5 w-5 text-destructive" />
              {t('admin.messageReports.selectDuration')}
            </DialogTitle>
            <DialogDescription>
              {selectedReport && (
                <span className="font-medium">
                  {language === 'pl' ? 'Użytkownik: ' : 'User: '}
                  {selectedReport.reported_user_name}
                </span>
              )}
            </DialogDescription>
          </DialogHeader>
          
          <RadioGroup value={blockDuration} onValueChange={setBlockDuration} className="space-y-3">
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="24h" id="block-24h" />
              <Label htmlFor="block-24h">{t('admin.messageReports.duration24h')}</Label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="7d" id="block-7d" />
              <Label htmlFor="block-7d">{t('admin.messageReports.duration7d')}</Label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="30d" id="block-30d" />
              <Label htmlFor="block-30d">{t('admin.messageReports.duration30d')}</Label>
            </div>
            <div className="flex items-center space-x-3">
              <RadioGroupItem value="permanent" id="block-permanent" />
              <Label htmlFor="block-permanent">{t('admin.messageReports.durationPermanent')}</Label>
            </div>
          </RadioGroup>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowBlockOptions(false)} disabled={blocking}>
              {t('common.cancel')}
            </Button>
            <Button 
              variant="destructive" 
              onClick={() => setShowBlockConfirm(true)}
              disabled={blocking}
            >
              <Ban className="h-4 w-4 mr-1" />
              {t('admin.messageReports.blockUser')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Block user confirmation */}
      <AlertDialog open={showBlockConfirm} onOpenChange={setShowBlockConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Ban className="h-5 w-5 text-destructive" />
              {t('admin.messageReports.blockConfirmTitle')}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.messageReports.blockConfirmDescription')}
              {selectedReport && (
                <span className="block mt-2 font-medium">
                  {language === 'pl' ? 'Użytkownik: ' : 'User: '}
                  {selectedReport.reported_user_name}
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={blocking}>{t('common.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleBlockUser} 
              className="bg-destructive hover:bg-destructive/90"
              disabled={blocking}
            >
              {blocking ? (
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <Ban className="h-4 w-4 mr-1" />
                  {t('common.confirm')}
                </>
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete confirmation */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.messageReports.deleteConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>{t('admin.messageReports.deleteConfirmDescription')}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              {t('admin.messageReports.deleteReport')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* User profile dialog */}
      <UserProfileDialog
        userId={profileUserId}
        open={showUserProfile}
        onOpenChange={setShowUserProfile}
        onSendMessage={() => {}}
        currentUser={user}
      />
    </div>
  );
}

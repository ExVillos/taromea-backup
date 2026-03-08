import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';

export interface MessageReport {
  id: string;
  message_id: string | null;
  conversation_partner_id: string;
  reporter_id: string;
  reported_user_id: string;
  reason: string;
  description: string | null;
  status: string;
  admin_notes: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  reporter_name?: string;
  reported_user_name?: string;
  message_content?: string;
}

export interface ReportStats {
  pending: number;
  reviewed: number;
  actionTaken: number;
  dismissed: number;
  total: number;
}

export function useMessageReports() {
  const { user } = useAuth();
  const [reports, setReports] = useState<MessageReport[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<ReportStats>({
    pending: 0,
    reviewed: 0,
    actionTaken: 0,
    dismissed: 0,
    total: 0,
  });

  const fetchReports = useCallback(async (statusFilter?: string) => {
    setLoading(true);
    try {
      let query = supabase
        .from('message_reports')
        .select('*')
        .order('created_at', { ascending: false });

      if (statusFilter && statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      const { data, error } = await query;

      if (error) throw error;

      // Fetch additional data for each report
      const enrichedReports = await Promise.all(
        (data || []).map(async (report) => {
          const enriched: MessageReport = { ...report };

          // Get reporter name
          const { data: reporterProfile } = await supabase
            .from('profiles')
            .select('display_name')
            .eq('user_id', report.reporter_id)
            .single();
          enriched.reporter_name = reporterProfile?.display_name || 'Użytkownik';

          // Get reported user name
          const { data: reportedProfile } = await supabase
            .from('profiles')
            .select('display_name')
            .eq('user_id', report.reported_user_id)
            .single();
          enriched.reported_user_name = reportedProfile?.display_name || 'Użytkownik';

          // Get message content if available
          if (report.message_id) {
            const { data: message } = await supabase
              .from('user_messages')
              .select('content')
              .eq('id', report.message_id)
              .single();
            enriched.message_content = message?.content;
          }

          return enriched;
        })
      );

      setReports(enrichedReports);
    } catch (err) {
      console.error('Error fetching reports:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('message_reports')
        .select('status');

      if (error) throw error;

      const statsResult: ReportStats = {
        pending: 0,
        reviewed: 0,
        actionTaken: 0,
        dismissed: 0,
        total: data?.length || 0,
      };

      data?.forEach((report) => {
        switch (report.status) {
          case 'pending':
            statsResult.pending++;
            break;
          case 'reviewed':
            statsResult.reviewed++;
            break;
          case 'action_taken':
            statsResult.actionTaken++;
            break;
          case 'dismissed':
            statsResult.dismissed++;
            break;
        }
      });

      setStats(statsResult);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  }, []);

  const updateReportStatus = useCallback(
    async (
      reportId: string,
      status: 'pending' | 'reviewed' | 'action_taken' | 'dismissed',
      adminNotes?: string
    ) => {
      if (!user) return { error: new Error('Not authenticated') };

      try {
        const updateData: Record<string, unknown> = {
          status,
          reviewed_by: user.id,
          reviewed_at: new Date().toISOString(),
        };

        if (adminNotes !== undefined) {
          updateData.admin_notes = adminNotes;
        }

        const { error } = await supabase
          .from('message_reports')
          .update(updateData)
          .eq('id', reportId);

        if (error) throw error;

        // Refresh reports
        await fetchReports();
        await fetchStats();

        return { error: null };
      } catch (err) {
        console.error('Error updating report:', err);
        return { error: err };
      }
    },
    [user, fetchReports, fetchStats]
  );

  const deleteReport = useCallback(
    async (reportId: string) => {
      try {
        const { error } = await supabase
          .from('message_reports')
          .delete()
          .eq('id', reportId);

        if (error) throw error;

        await fetchReports();
        await fetchStats();

        return { error: null };
      } catch (err) {
        console.error('Error deleting report:', err);
        return { error: err };
      }
    },
    [fetchReports, fetchStats]
  );

  useEffect(() => {
    if (user) {
      fetchStats();
    }
  }, [user, fetchStats]);

  return {
    reports,
    loading,
    stats,
    fetchReports,
    fetchStats,
    updateReportStatus,
    deleteReport,
  };
}

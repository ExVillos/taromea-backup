import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { sanitizeTextInput } from '@/lib/inputSanitizer';

export type BugCategory = 'ui_bug' | 'crash' | 'performance' | 'feature' | 'other';
export type BugStatus = 'new' | 'reviewing' | 'resolved' | 'closed';

export interface BugReport {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: BugCategory;
  current_route: string | null;
  browser_info: string | null;
  screenshot_url: string | null;
  status: BugStatus;
  admin_notes: string | null;
  resolved_by: string | null;
  resolved_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateBugReportInput {
  title: string;
  description: string;
  category: BugCategory;
  current_route?: string;
  screenshot_url?: string;
}

export function useBugReports() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [reports, setReports] = useState<BugReport[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch user's own bug reports
  const fetchMyReports = useCallback(async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('bug_reports')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setReports(data as BugReport[]);
    } catch (error) {
      console.error('Error fetching bug reports:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  // Fetch all bug reports (admin only)
  const fetchAllReports = useCallback(async (filters?: { status?: BugStatus; category?: BugCategory }) => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('bug_reports')
        .select('*')
        .order('created_at', { ascending: false });

      if (filters?.status) {
        query = query.eq('status', filters.status);
      }
      if (filters?.category) {
        query = query.eq('category', filters.category);
      }

      const { data, error } = await query;

      if (error) throw error;
      setReports(data as BugReport[]);
    } catch (error) {
      console.error('Error fetching all bug reports:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Create a new bug report
  const createReport = useCallback(async (input: CreateBugReportInput): Promise<boolean> => {
    if (!user) {
      toast({
        title: 'Błąd',
        description: 'Musisz być zalogowany, aby zgłosić problem',
        variant: 'destructive'
      });
      return false;
    }

    setIsSubmitting(true);
    try {
      const sanitizedTitle = sanitizeTextInput(input.title).slice(0, 100);
      const sanitizedDescription = sanitizeTextInput(input.description).slice(0, 2000);

      if (!sanitizedTitle || !sanitizedDescription) {
        toast({
          title: 'Błąd',
          description: 'Tytuł i opis są wymagane',
          variant: 'destructive'
        });
        return false;
      }

      const browserInfo = navigator.userAgent;

      const { error } = await supabase
        .from('bug_reports')
        .insert({
          user_id: user.id,
          title: sanitizedTitle,
          description: sanitizedDescription,
          category: input.category,
          current_route: input.current_route || null,
          browser_info: browserInfo,
          screenshot_url: input.screenshot_url || null
        });

      if (error) throw error;

      toast({
        title: 'Dziękujemy!',
        description: 'Twoje zgłoszenie zostało wysłane'
      });

      return true;
    } catch (error) {
      console.error('Error creating bug report:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się wysłać zgłoszenia',
        variant: 'destructive'
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [user, toast]);

  // Update report status (admin only)
  const updateReportStatus = useCallback(async (
    reportId: string, 
    status: BugStatus, 
    adminNotes?: string
  ): Promise<boolean> => {
    try {
      const updateData: Partial<BugReport> = { status };
      
      if (adminNotes !== undefined) {
        updateData.admin_notes = sanitizeTextInput(adminNotes);
      }
      
      if (status === 'resolved' && user) {
        updateData.resolved_by = user.id;
        updateData.resolved_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from('bug_reports')
        .update(updateData)
        .eq('id', reportId);

      if (error) throw error;

      setReports(prev => prev.map(r => 
        r.id === reportId ? { ...r, ...updateData } : r
      ));

      toast({
        title: 'Zaktualizowano',
        description: 'Status zgłoszenia został zmieniony'
      });

      return true;
    } catch (error) {
      console.error('Error updating bug report:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaktualizować zgłoszenia',
        variant: 'destructive'
      });
      return false;
    }
  }, [user, toast]);

  // Delete report (admin only)
  const deleteReport = useCallback(async (reportId: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('bug_reports')
        .delete()
        .eq('id', reportId);

      if (error) throw error;

      setReports(prev => prev.filter(r => r.id !== reportId));

      toast({
        title: 'Usunięto',
        description: 'Zgłoszenie zostało usunięte'
      });

      return true;
    } catch (error) {
      console.error('Error deleting bug report:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć zgłoszenia',
        variant: 'destructive'
      });
      return false;
    }
  }, [toast]);

  return {
    reports,
    isLoading,
    isSubmitting,
    fetchMyReports,
    fetchAllReports,
    createReport,
    updateReportStatus,
    deleteReport
  };
}

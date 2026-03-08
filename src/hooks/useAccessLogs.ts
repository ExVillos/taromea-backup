import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface AccessLog {
  id: string;
  admin_user_id: string;
  action_type: string;
  target_user_id: string | null;
  details: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  success: boolean;
  error_message: string | null;
  created_at: string;
}

export interface AccessLogFilters {
  actionType?: string;
  startDate?: Date;
  endDate?: Date;
  adminUserId?: string;
  successOnly?: boolean;
  failedOnly?: boolean;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

const DEFAULT_PAGE_SIZE = 20;

export function useAccessLogs() {
  const [logs, setLogs] = useState<AccessLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<AccessLogFilters>({});
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    totalCount: 0,
    totalPages: 0
  });

  const fetchLogs = useCallback(async (
    currentFilters?: AccessLogFilters, 
    page: number = 1, 
    pageSize: number = DEFAULT_PAGE_SIZE
  ) => {
    setLoading(true);
    setError(null);

    try {
      // First get total count with filters
      let countQuery = supabase
        .from('admin_access_logs')
        .select('*', { count: 'exact', head: true });

      // Apply filters to count query
      const appliedFilters = currentFilters || filters;
      
      if (appliedFilters.actionType) {
        countQuery = countQuery.eq('action_type', appliedFilters.actionType);
      }
      if (appliedFilters.adminUserId) {
        countQuery = countQuery.eq('admin_user_id', appliedFilters.adminUserId);
      }
      if (appliedFilters.startDate) {
        countQuery = countQuery.gte('created_at', appliedFilters.startDate.toISOString());
      }
      if (appliedFilters.endDate) {
        countQuery = countQuery.lte('created_at', appliedFilters.endDate.toISOString());
      }
      if (appliedFilters.successOnly) {
        countQuery = countQuery.eq('success', true);
      }
      if (appliedFilters.failedOnly) {
        countQuery = countQuery.eq('success', false);
      }

      const { count, error: countError } = await countQuery;

      if (countError) throw countError;

      const totalCount = count || 0;
      const totalPages = Math.ceil(totalCount / pageSize);

      // Now fetch paginated data
      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;

      let dataQuery = supabase
        .from('admin_access_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .range(from, to);

      // Apply same filters to data query
      if (appliedFilters.actionType) {
        dataQuery = dataQuery.eq('action_type', appliedFilters.actionType);
      }
      if (appliedFilters.adminUserId) {
        dataQuery = dataQuery.eq('admin_user_id', appliedFilters.adminUserId);
      }
      if (appliedFilters.startDate) {
        dataQuery = dataQuery.gte('created_at', appliedFilters.startDate.toISOString());
      }
      if (appliedFilters.endDate) {
        dataQuery = dataQuery.lte('created_at', appliedFilters.endDate.toISOString());
      }
      if (appliedFilters.successOnly) {
        dataQuery = dataQuery.eq('success', true);
      }
      if (appliedFilters.failedOnly) {
        dataQuery = dataQuery.eq('success', false);
      }

      const { data, error: queryError } = await dataQuery;

      if (queryError) throw queryError;

      setLogs((data as AccessLog[]) || []);
      setPagination({
        page,
        pageSize,
        totalCount,
        totalPages
      });
    } catch (err) {
      console.error('Error fetching access logs:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch access logs');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const updateFilters = useCallback((newFilters: AccessLogFilters) => {
    setFilters(newFilters);
    fetchLogs(newFilters, 1, pagination.pageSize);
  }, [fetchLogs, pagination.pageSize]);

  const goToPage = useCallback((page: number) => {
    fetchLogs(filters, page, pagination.pageSize);
  }, [fetchLogs, filters, pagination.pageSize]);

  const setPageSize = useCallback((pageSize: number) => {
    fetchLogs(filters, 1, pageSize);
  }, [fetchLogs, filters]);

  useEffect(() => {
    fetchLogs();
  }, []);

  return {
    logs,
    loading,
    error,
    filters,
    pagination,
    updateFilters,
    goToPage,
    setPageSize,
    refetch: () => fetchLogs(filters, pagination.page, pagination.pageSize)
  };
}

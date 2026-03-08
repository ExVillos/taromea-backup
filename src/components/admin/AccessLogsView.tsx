import { useState } from 'react';
import { useAccessLogs, AccessLogFilters } from '@/hooks/useAccessLogs';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious,
  PaginationEllipsis
} from '@/components/ui/pagination';
import { 
  RefreshCw, 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  User, 
  Globe,
  Filter,
  X,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

const ACTION_TYPES = [
  { value: 'all', label: 'Wszystkie akcje' },
  { value: 'view_users_with_emails', label: 'Przeglądanie użytkowników' },
  { value: 'delete_user', label: 'Usuwanie użytkownika' },
  { value: 'grant_role', label: 'Nadawanie roli' },
  { value: 'revoke_role', label: 'Odbieranie roli' },
];

const PAGE_SIZES = [10, 20, 50, 100];

export function AccessLogsView() {
  const { 
    logs, 
    loading, 
    error, 
    filters,
    pagination,
    updateFilters,
    goToPage,
    setPageSize,
    refetch 
  } = useAccessLogs();
  
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<AccessLogFilters>({});
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const handleApplyFilters = () => {
    updateFilters(localFilters);
  };

  const handleClearFilters = () => {
    setLocalFilters({});
    updateFilters({});
  };

  const toggleRowExpanded = (id: string) => {
    setExpandedRows(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const getActionLabel = (actionType: string) => {
    const action = ACTION_TYPES.find(a => a.value === actionType);
    return action?.label || actionType;
  };

  const getActionColor = (actionType: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (actionType) {
      case 'delete_user':
        return 'destructive';
      case 'view_users_with_emails':
        return 'secondary';
      case 'grant_role':
        return 'default';
      case 'revoke_role':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  const renderPaginationItems = () => {
    const items = [];
    const { page, totalPages } = pagination;
    
    // Always show first page
    items.push(
      <PaginationItem key={1}>
        <PaginationLink 
          onClick={() => goToPage(1)} 
          isActive={page === 1}
          className="cursor-pointer"
        >
          1
        </PaginationLink>
      </PaginationItem>
    );

    // Show ellipsis if needed
    if (page > 3) {
      items.push(
        <PaginationItem key="ellipsis-start">
          <PaginationEllipsis />
        </PaginationItem>
      );
    }

    // Show pages around current page
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) {
      items.push(
        <PaginationItem key={i}>
          <PaginationLink 
            onClick={() => goToPage(i)} 
            isActive={page === i}
            className="cursor-pointer"
          >
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }

    // Show ellipsis if needed
    if (page < totalPages - 2) {
      items.push(
        <PaginationItem key="ellipsis-end">
          <PaginationEllipsis />
        </PaginationItem>
      );
    }

    // Always show last page if more than 1 page
    if (totalPages > 1) {
      items.push(
        <PaginationItem key={totalPages}>
          <PaginationLink 
            onClick={() => goToPage(totalPages)} 
            isActive={page === totalPages}
            className="cursor-pointer"
          >
            {totalPages}
          </PaginationLink>
        </PaginationItem>
      );
    }

    return items;
  };

  const hasActiveFilters = Object.values(filters).some(v => v !== undefined && v !== '');

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">Logi dostępu administratorów</h2>
          {pagination.totalCount > 0 && (
            <Badge variant="outline" className="ml-2">
              {pagination.totalCount} wpisów
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant={filtersOpen ? "secondary" : "outline"}
            size="sm"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <Filter className="h-4 w-4 mr-1" />
            Filtry
            {hasActiveFilters && (
              <Badge variant="default" className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
                !
              </Badge>
            )}
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={refetch}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Filters Panel */}
      <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen}>
        <CollapsibleContent>
          <Card className="mb-4">
            <CardContent className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Action Type Filter */}
                <div className="space-y-2">
                  <Label>Typ akcji</Label>
                  <Select 
                    value={localFilters.actionType || 'all'} 
                    onValueChange={(v) => setLocalFilters(prev => ({ 
                      ...prev, 
                      actionType: v === 'all' ? undefined : v 
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Wybierz typ" />
                    </SelectTrigger>
                    <SelectContent>
                      {ACTION_TYPES.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date From Filter */}
                <div className="space-y-2">
                  <Label>Data od</Label>
                  <Input 
                    type="date"
                    value={localFilters.startDate ? format(localFilters.startDate, 'yyyy-MM-dd') : ''}
                    onChange={(e) => setLocalFilters(prev => ({
                      ...prev,
                      startDate: e.target.value ? new Date(e.target.value) : undefined
                    }))}
                  />
                </div>

                {/* Date To Filter */}
                <div className="space-y-2">
                  <Label>Data do</Label>
                  <Input 
                    type="date"
                    value={localFilters.endDate ? format(localFilters.endDate, 'yyyy-MM-dd') : ''}
                    onChange={(e) => setLocalFilters(prev => ({
                      ...prev,
                      endDate: e.target.value ? new Date(e.target.value) : undefined
                    }))}
                  />
                </div>

                {/* Status Filter */}
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select 
                    value={
                      localFilters.successOnly ? 'success' : 
                      localFilters.failedOnly ? 'failed' : 'all'
                    } 
                    onValueChange={(v) => setLocalFilters(prev => ({ 
                      ...prev, 
                      successOnly: v === 'success' ? true : undefined,
                      failedOnly: v === 'failed' ? true : undefined
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Wszystkie</SelectItem>
                      <SelectItem value="success">Tylko sukces</SelectItem>
                      <SelectItem value="failed">Tylko błędy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" size="sm" onClick={handleClearFilters}>
                  <X className="h-4 w-4 mr-1" />
                  Wyczyść
                </Button>
                <Button size="sm" onClick={handleApplyFilters}>
                  <Filter className="h-4 w-4 mr-1" />
                  Zastosuj
                </Button>
              </div>
            </CardContent>
          </Card>
        </CollapsibleContent>
      </Collapsible>

      {/* Error State */}
      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-4">
            <p className="text-destructive text-sm">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Table */}
      <Card>
        <ScrollArea className="h-[500px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">Data/Czas</TableHead>
                <TableHead className="w-[150px]">Akcja</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Admin</TableHead>
                <TableHead>Cel</TableHead>
                <TableHead className="w-[120px]">IP</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length === 0 && !loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                    Brak logów do wyświetlenia
                  </TableCell>
                </TableRow>
              ) : (
                logs.map(log => (
                  <>
                    <TableRow 
                      key={log.id} 
                      className="cursor-pointer hover:bg-accent/50"
                      onClick={() => toggleRowExpanded(log.id)}
                    >
                      <TableCell className="font-mono text-xs">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          {format(new Date(log.created_at), 'dd.MM.yyyy HH:mm:ss', { locale: pl })}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getActionColor(log.action_type)}>
                          {getActionLabel(log.action_type)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {log.success ? (
                          <div className="flex items-center gap-1 text-green-600">
                            <CheckCircle className="h-4 w-4" />
                            <span className="text-xs">OK</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-destructive">
                            <XCircle className="h-4 w-4" />
                            <span className="text-xs">Błąd</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <User className="h-3 w-3" />
                          <span className="font-mono">{log.admin_user_id.substring(0, 8)}...</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {log.target_user_id ? (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <User className="h-3 w-3" />
                            <span className="font-mono">{log.target_user_id.substring(0, 8)}...</span>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {log.ip_address ? (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Globe className="h-3 w-3" />
                            <span className="font-mono">{log.ip_address}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {expandedRows.has(log.id) ? (
                          <ChevronUp className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        )}
                      </TableCell>
                    </TableRow>
                    
                    {/* Expanded Details Row */}
                    {expandedRows.has(log.id) && (
                      <TableRow key={`${log.id}-details`}>
                        <TableCell colSpan={7} className="bg-muted/50 p-4">
                          <div className="space-y-2 text-sm">
                            {log.error_message && (
                              <div>
                                <span className="font-medium text-destructive">Błąd: </span>
                                <span>{log.error_message}</span>
                              </div>
                            )}
                            {log.user_agent && (
                              <div>
                                <span className="font-medium">User Agent: </span>
                                <span className="text-muted-foreground text-xs font-mono break-all">
                                  {log.user_agent}
                                </span>
                              </div>
                            )}
                            {log.details && Object.keys(log.details).length > 0 && (
                              <div>
                                <span className="font-medium">Szczegóły: </span>
                                <pre className="mt-1 text-xs bg-background p-2 rounded overflow-x-auto">
                                  {JSON.stringify(log.details, null, 2)}
                                </pre>
                              </div>
                            )}
                            <div className="text-xs text-muted-foreground pt-2 border-t">
                              <span className="font-medium">ID: </span>
                              <span className="font-mono">{log.id}</span>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </Card>

      {/* Pagination */}
      {pagination.totalPages > 0 && (
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Pokaż:</span>
            <Select 
              value={pagination.pageSize.toString()} 
              onValueChange={(v) => setPageSize(parseInt(v))}
            >
              <SelectTrigger className="w-[80px] h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAGE_SIZES.map(size => (
                  <SelectItem key={size} value={size.toString()}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span>na stronę</span>
          </div>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => pagination.page > 1 && goToPage(pagination.page - 1)}
                  className={pagination.page <= 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
              
              {renderPaginationItems()}
              
              <PaginationItem>
                <PaginationNext 
                  onClick={() => pagination.page < pagination.totalPages && goToPage(pagination.page + 1)}
                  className={pagination.page >= pagination.totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>

          <div className="text-sm text-muted-foreground">
            Strona {pagination.page} z {pagination.totalPages}
          </div>
        </div>
      )}
    </div>
  );
}

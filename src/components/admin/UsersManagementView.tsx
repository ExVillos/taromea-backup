import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { addMonths, addYears } from 'date-fns';
import { PageHeader } from '@/components/PageHeader';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  ChevronRight,
  UserCircle,
  Shield,
  Crown,
  UserX,
  RefreshCw,
  Mail,
  MessageCircleHeart,
  Search,
  Filter,
  MoreHorizontal,
  Users,
  Send,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUserManagement, UserWithRoles } from '@/hooks/useUserManagement';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { BroadcastMessageDialog } from './BroadcastMessageDialog';
import { useLanguage, getLanguageDisplayCode } from '@/contexts/LanguageContext';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

interface UsersManagementViewProps {
  onBack: () => void;
}

type RoleFilter = 'all' | 'admin' | 'moderator' | 'mentor' | 'user';

const USERS_PER_PAGE = 15;

export function UsersManagementView({ onBack }: UsersManagementViewProps) {
  const { t, language } = useLanguage();
  const { 
    users, 
    isLoading, 
    fetchUsers, 
    grantRole, 
    revokeRole, 
    grantPremium,
    revokePremium,
    deleteUser,
    getUserJournalEntries 
  } = useUserManagement();

  // View states
  const [selectedUser, setSelectedUser] = useState<UserWithRoles | null>(null);
  const [showDetailView, setShowDetailView] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showRoleDialog, setShowRoleDialog] = useState(false);
  const [roleAction, setRoleAction] = useState<{ type: 'grant' | 'revoke'; role: 'admin' | 'moderator' | 'mentor' | 'user' } | null>(null);
  const [userJournalEntries, setUserJournalEntries] = useState<any[]>([]);
  const [isLoadingEntries, setIsLoadingEntries] = useState(false);
  const [showPremiumDialog, setShowPremiumDialog] = useState(false);
  const [premiumDuration, setPremiumDuration] = useState<'1m' | '3m' | '1y' | 'forever'>('1m');

  // New filter and pagination states
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [showBulkActionDialog, setShowBulkActionDialog] = useState(false);
  const [bulkAction, setBulkAction] = useState<{ type: 'grant' | 'revoke'; role: 'admin' | 'moderator' | 'mentor' } | null>(null);
  const [showBroadcastDialog, setShowBroadcastDialog] = useState(false);

  // Energy management states
  const [userEnergy, setUserEnergy] = useState<{ daily_points: number; bonus_points: number } | null>(null);
  const [grantPointsAmount, setGrantPointsAmount] = useState('');
  const [isLoadingEnergy, setIsLoadingEnergy] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, roleFilter]);

  // Filtered and paginated users
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      // Search filter
      const matchesSearch = !searchQuery || 
        user.display_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Role filter
      let matchesRole = true;
      if (roleFilter !== 'all') {
        if (roleFilter === 'user') {
          matchesRole = user.roles.length === 0;
        } else {
          matchesRole = user.roles.some(r => r.role === roleFilter);
        }
      }
      
      return matchesSearch && matchesRole;
    });
  }, [users, searchQuery, roleFilter]);

  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
  
  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * USERS_PER_PAGE;
    return filteredUsers.slice(start, start + USERS_PER_PAGE);
  }, [filteredUsers, currentPage]);

  const handleViewUser = async (user: UserWithRoles) => {
    setSelectedUser(user);
    setShowDetailView(true);
    setIsLoadingEntries(true);
    setIsLoadingEnergy(true);
    
    // Fetch journal entries
    const entries = await getUserJournalEntries(user.user_id);
    setUserJournalEntries(entries);
    setIsLoadingEntries(false);
    
    // Fetch user energy
    const { data: energyData } = await supabase
      .from('user_energy')
      .select('daily_points, bonus_points')
      .eq('user_id', user.user_id)
      .single();
    
    setUserEnergy(energyData || null);
    setIsLoadingEnergy(false);
    setGrantPointsAmount('');
  };

  const handleGrantEnergy = async () => {
    if (!selectedUser || !grantPointsAmount) return;
    
    const points = parseInt(grantPointsAmount);
    if (isNaN(points) || points <= 0) {
      toast.error(t('admin.users.invalidPoints'));
      return;
    }
    
    setIsLoadingEnergy(true);
    
    try {
      // Check if user has energy record
      const { data: existing } = await supabase
        .from('user_energy')
        .select('id, bonus_points')
        .eq('user_id', selectedUser.user_id)
        .single();
      
      if (existing) {
        // Update existing record
        await supabase
          .from('user_energy')
          .update({ bonus_points: existing.bonus_points + points })
          .eq('id', existing.id);
      } else {
        // Create new record
        await supabase
          .from('user_energy')
          .insert({
            user_id: selectedUser.user_id,
            daily_points: 5,
            bonus_points: points,
            last_reset_date: new Date().toISOString().split('T')[0],
          });
      }
      
      // Log transaction
      const newBalance = (existing?.bonus_points || 0) + points + 5;
      await supabase.from('energy_transactions').insert({
        user_id: selectedUser.user_id,
        type: 'admin_grant',
        points_change: points,
        balance_after: newBalance,
        metadata: { granted_by: 'admin' },
      });
      
      // Refresh energy display
      const { data: updated } = await supabase
        .from('user_energy')
        .select('daily_points, bonus_points')
        .eq('user_id', selectedUser.user_id)
        .single();
      
      setUserEnergy(updated || null);
      setGrantPointsAmount('');
      toast.success(t('admin.users.pointsGranted').replace('{count}', String(points)));
    } catch (error) {
      console.error('Error granting energy:', error);
      toast.error(t('admin.users.pointsError'));
    } finally {
      setIsLoadingEnergy(false);
    }
  };

  const handleGrantRole = (role: 'admin' | 'moderator' | 'mentor' | 'user') => {
    setRoleAction({ type: 'grant', role });
    setShowRoleDialog(true);
  };

  const handleRevokeRole = (role: 'admin' | 'moderator' | 'mentor' | 'user') => {
    setRoleAction({ type: 'revoke', role });
    setShowRoleDialog(true);
  };

  const confirmRoleAction = async () => {
    if (!selectedUser || !roleAction) return;
    
    if (roleAction.type === 'grant') {
      await grantRole(selectedUser.user_id, roleAction.role);
    } else {
      await revokeRole(selectedUser.user_id, roleAction.role);
    }
    
    setShowRoleDialog(false);
    setRoleAction(null);
    await fetchUsers();
    const updatedUser = users.find(u => u.user_id === selectedUser.user_id);
    if (updatedUser) setSelectedUser(updatedUser);
  };

  const confirmDeleteUser = async () => {
    if (!selectedUser) return;
    await deleteUser(selectedUser.user_id);
    setShowDeleteConfirm(false);
    setShowDetailView(false);
    setSelectedUser(null);
  };

  const confirmGrantPremium = async () => {
    if (!selectedUser) return;
    
    let expiresAt: Date | undefined;
    const now = new Date();
    
    switch (premiumDuration) {
      case '1m':
        expiresAt = addMonths(now, 1);
        break;
      case '3m':
        expiresAt = addMonths(now, 3);
        break;
      case '1y':
        expiresAt = addYears(now, 1);
        break;
      case 'forever':
        expiresAt = undefined;
        break;
    }
    
    const updatedUsers = await grantPremium(selectedUser.user_id, expiresAt);
    setShowPremiumDialog(false);
    
    // Update selected user with fresh data from returned list
    if (updatedUsers) {
      const updatedUser = updatedUsers.find(u => u.user_id === selectedUser.user_id);
      if (updatedUser) setSelectedUser(updatedUser);
    }
  };

  const handleRevokePremium = async () => {
    if (!selectedUser) return;
    const updatedUsers = await revokePremium(selectedUser.user_id);
    
    // Update selected user with fresh data from returned list
    if (updatedUsers) {
      const updatedUser = updatedUsers.find(u => u.user_id === selectedUser.user_id);
      if (updatedUser) setSelectedUser(updatedUser);
    }
  };

  // Bulk selection handlers
  const handleSelectUser = (userId: string, checked: boolean) => {
    const newSet = new Set(selectedUsers);
    if (checked) {
      newSet.add(userId);
    } else {
      newSet.delete(userId);
    }
    setSelectedUsers(newSet);
  };

  const handleSelectAll = () => {
    if (selectedUsers.size === paginatedUsers.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(paginatedUsers.map(u => u.user_id)));
    }
  };

  const handleBulkAction = (type: 'grant' | 'revoke', role: 'admin' | 'moderator' | 'mentor') => {
    setBulkAction({ type, role });
    setShowBulkActionDialog(true);
  };

  const confirmBulkAction = async () => {
    if (!bulkAction || selectedUsers.size === 0) return;
    
    for (const userId of selectedUsers) {
      if (bulkAction.type === 'grant') {
        await grantRole(userId, bulkAction.role);
      } else {
        await revokeRole(userId, bulkAction.role);
      }
    }
    
    setShowBulkActionDialog(false);
    setBulkAction(null);
    setSelectedUsers(new Set());
    await fetchUsers();
  };

  // User detail view
  if (showDetailView && selectedUser) {
    const hasAdminRole = selectedUser.roles.some(r => r.role === 'admin');
    const hasModeratorRole = selectedUser.roles.some(r => r.role === 'moderator');
    const hasMentorRole = selectedUser.roles.some(r => r.role === 'mentor');

    return (
      <div className="min-h-screen pb-24">
        <PageHeader 
          title={selectedUser.display_name || t('admin.users.details')} 
          onBack={() => setShowDetailView(false)} 
        />
        

          <div className="px-4 space-y-6">
            {/* User info */}
            <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <UserCircle className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg text-foreground">
                    {selectedUser.display_name || t('admin.users.noName')}
                  </h3>
                  {selectedUser.email && (
                    <p className="text-sm text-gold flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3" />
                      {selectedUser.email}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-0.5">
                    ID: {selectedUser.user_id.slice(0, 8)}...
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gold/10">
                <div>
                  <p className="text-xs text-muted-foreground">{t('admin.users.language')}</p>
                  <p className="text-sm text-foreground">{getLanguageDisplayCode(selectedUser.preferred_language || 'pl')}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{t('admin.users.sound')}</p>
                  <p className="text-sm text-foreground">{selectedUser.sound_enabled ? t('admin.users.soundOn') : t('admin.users.soundOff')}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{t('admin.users.registration')}</p>
                  <p className="text-sm text-foreground">{new Date(selectedUser.created_at).toLocaleDateString(language)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{t('admin.users.entries')}</p>
                  <p className="text-sm text-foreground">{selectedUser.journalCount || 0}</p>
                </div>
              </div>
            </div>

            {/* Roles */}
            <div className="space-y-3">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.users.roles')}
              </h3>
              
              <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
                {/* Current roles */}
                <div className="flex flex-wrap gap-2">
                  {selectedUser.roles.length === 0 ? (
                    <span className="text-xs text-muted-foreground">{t('admin.users.noRoles')}</span>
                  ) : (
                    selectedUser.roles.map(role => (
                      <div 
                        key={role.id}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs",
                          role.role === 'admin' && "bg-gold/20 text-gold",
                          role.role === 'moderator' && "bg-cosmic/20 text-cosmic",
                          role.role === 'mentor' && "bg-emerald-500/20 text-emerald-400",
                          role.role === 'user' && "bg-muted text-muted-foreground"
                        )}
                      >
                        {role.role === 'admin' && <Crown className="w-3 h-3" />}
                        {role.role === 'moderator' && <Shield className="w-3 h-3" />}
                        {role.role === 'mentor' && <MessageCircleHeart className="w-3 h-3" />}
                        {role.role}
                        <button 
                          onClick={() => handleRevokeRole(role.role)}
                          className="ml-1 hover:text-red-400"
                        >
                          ×
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Add role */}
                <div className="flex gap-2 pt-2 border-t border-gold/10">
                  <Select onValueChange={(v) => handleGrantRole(v as 'admin' | 'moderator' | 'mentor' | 'user')}>
                    <SelectTrigger className="flex-1 bg-transparent border-gold/20">
                      <SelectValue placeholder={t('admin.users.addRole')} />
                    </SelectTrigger>
                    <SelectContent>
                      {!hasAdminRole && <SelectItem value="admin">Administrator</SelectItem>}
                      {!hasModeratorRole && <SelectItem value="moderator">Moderator</SelectItem>}
                      {!hasMentorRole && <SelectItem value="mentor">Mentor</SelectItem>}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Subscription */}
            <div className="space-y-3">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.users.subscription')}
              </h3>
              
              <div className={cn(
                "p-4 rounded-xl border space-y-3",
                selectedUser.subscription?.plan_type === 'premium' 
                  ? "bg-gold/5 border-gold/20" 
                  : "bg-card/50 border-gold/10"
              )}>
                {/* Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center",
                      selectedUser.subscription?.plan_type === 'premium' 
                        ? "bg-gold/20 text-gold" 
                        : "bg-muted text-muted-foreground"
                    )}>
                      <Crown className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {selectedUser.subscription?.plan_type === 'premium' ? t('admin.users.premium') : 
                         selectedUser.subscription?.plan_type === 'trial' ? t('admin.users.trial') : t('admin.users.free')}
                      </p>
                      {selectedUser.subscription?.expires_at && (
                        <p className="text-xs text-muted-foreground">
                          {t('admin.users.until')} {new Date(selectedUser.subscription.expires_at).toLocaleDateString(language)}
                        </p>
                      )}
                      {selectedUser.subscription?.plan_type === 'premium' && !selectedUser.subscription?.expires_at && (
                        <p className="text-xs text-gold">{t('admin.users.forever')}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2 border-t border-gold/10">
                  {selectedUser.subscription?.plan_type !== 'premium' ? (
                    <Button
                      onClick={() => setShowPremiumDialog(true)}
                      size="sm"
                      className="flex-1 bg-gold text-background hover:bg-gold/90"
                    >
                      <Crown className="w-4 h-4 mr-2" />
                      {t('admin.users.grantPremium')}
                    </Button>
                  ) : (
                    <Button
                      onClick={handleRevokePremium}
                      variant="outline"
                      size="sm"
                      className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10"
                    >
                      {t('admin.users.revokePremium')}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Energy management */}
            <div className="space-y-3">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.users.energy')}
              </h3>
              
              <div className="p-4 rounded-xl bg-card/50 border border-gold/10 space-y-3">
                {isLoadingEnergy ? (
                  <div className="flex items-center justify-center py-4">
                    <RefreshCw className="w-5 h-5 text-gold animate-spin" />
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-muted-foreground">{t('admin.users.dailyPoints')}</p>
                        <p className="text-lg font-medium text-foreground flex items-center gap-1">
                          <Zap className="w-4 h-4 text-amber-400" />
                          {userEnergy?.daily_points ?? 0}/5
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">{t('admin.users.bonusPoints')}</p>
                        <p className="text-lg font-medium text-gold flex items-center gap-1">
                          <Zap className="w-4 h-4 text-gold" />
                          {userEnergy?.bonus_points ?? 0}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t border-gold/10 space-y-2">
                      <p className="text-xs text-muted-foreground">{t('admin.users.grantBonus')}</p>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          min={1}
                          placeholder={t('admin.users.pointsAmount')}
                          value={grantPointsAmount}
                          onChange={(e) => setGrantPointsAmount(e.target.value)}
                          className="bg-transparent border-gold/20"
                        />
                        <Button
                          onClick={handleGrantEnergy}
                          disabled={!grantPointsAmount || isLoadingEnergy}
                          size="sm"
                          className="bg-gold text-background hover:bg-gold/90"
                        >
                          <Zap className="w-4 h-4 mr-1" />
                          {t('admin.users.grant')}
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Journal entries */}
            <div className="space-y-3">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.users.journal')} ({userJournalEntries.length})
              </h3>
              
              {isLoadingEntries ? (
                <div className="flex items-center justify-center py-8">
                  <RefreshCw className="w-6 h-6 text-gold animate-spin" />
                </div>
              ) : userJournalEntries.length === 0 ? (
                <div className="p-4 rounded-xl bg-card/50 border border-gold/10 text-center text-sm text-muted-foreground">
                  {t('admin.users.noEntries')}
                </div>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {userJournalEntries.slice(0, 10).map((entry) => (
                    <div 
                      key={entry.id}
                      className="p-3 rounded-xl bg-card/50 border border-gold/10"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{entry.spread_name}</span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(entry.created_at).toLocaleDateString(language)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {entry.cards?.length || 0} {t('admin.users.cards')} • {entry.entry_type}
                      </p>
                    </div>
                  ))}
                  {userJournalEntries.length > 10 && (
                    <p className="text-xs text-muted-foreground text-center py-2">
                      {t('admin.users.andMore').replace('{count}', String(userJournalEntries.length - 10))}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Danger zone */}
            <div className="space-y-3">
              <h3 className="text-xs font-display text-destructive uppercase tracking-wider">
                {t('admin.users.dangerZone')}
              </h3>
              <Button
                onClick={() => setShowDeleteConfirm(true)}
                variant="outline"
                className="w-full border-destructive/30 text-destructive hover:bg-destructive/10"
              >
                <UserX className="w-4 h-4 mr-2" />
                {t('admin.users.deleteUser')}
              </Button>
            </div>
          </div>

        {/* Role confirmation dialog */}
        <AlertDialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
          <AlertDialogContent className="bg-card border-gold/20">
            <AlertDialogHeader>
              <AlertDialogTitle>
                {roleAction?.type === 'grant' ? t('admin.users.grantRole') : t('admin.users.revokeRole')}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {roleAction?.type === 'grant' 
                  ? t('admin.users.confirmGrant').replace('{role}', roleAction?.role || '').replace('{name}', selectedUser?.display_name || t('admin.users.thisUser'))
                  : t('admin.users.confirmRevoke').replace('{role}', roleAction?.role || '').replace('{name}', selectedUser?.display_name || t('admin.users.thisUser'))
                }
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-gold/20">{t('admin.users.cancel')}</AlertDialogCancel>
              <AlertDialogAction onClick={confirmRoleAction} className="bg-gold text-background">
                {t('admin.users.confirm')}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Delete confirmation dialog */}
        <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
          <AlertDialogContent className="bg-card border-gold/20">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-destructive">{t('admin.users.deleteUser')}</AlertDialogTitle>
              <AlertDialogDescription>
                {t('admin.users.confirmDelete').replace('{name}', selectedUser?.display_name || t('admin.users.thisUser'))}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-gold/20">{t('admin.users.cancel')}</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDeleteUser} className="bg-destructive hover:bg-destructive/90">
                {t('admin.users.deleteUser')}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Premium grant dialog */}
        <AlertDialog open={showPremiumDialog} onOpenChange={setShowPremiumDialog}>
          <AlertDialogContent className="bg-card border-gold/20">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-gold" />
                {t('admin.users.grantPremiumTitle')}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {t('admin.users.selectDuration').replace('{name}', selectedUser?.display_name || t('admin.users.thisUser'))}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="py-4 space-y-2">
              <Select value={premiumDuration} onValueChange={(v) => setPremiumDuration(v as '1m' | '3m' | '1y' | 'forever')}>
                <SelectTrigger className="w-full bg-transparent border-gold/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1m">{t('admin.users.1month')}</SelectItem>
                  <SelectItem value="3m">{t('admin.users.3months')}</SelectItem>
                  <SelectItem value="1y">{t('admin.users.1year')}</SelectItem>
                  <SelectItem value="forever">{t('admin.users.forever')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-gold/20">{t('admin.users.cancel')}</AlertDialogCancel>
              <AlertDialogAction onClick={confirmGrantPremium} className="bg-gold text-background">
                {t('admin.users.grantPremium')}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  // Users list view
  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.users.title')} onBack={onBack} />
      
      <div>
        <div className="px-4 space-y-4">
          {/* Search and Filters */}
          <div className="space-y-3">
            {/* Search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('admin.users.search')}
                className="pl-10 bg-card/50 border-gold/20"
              />
            </div>

            {/* Filters row */}
            <div className="flex gap-2 items-center flex-wrap">
              <Select value={roleFilter} onValueChange={(v) => setRoleFilter(v as RoleFilter)}>
                <SelectTrigger className="w-[160px] bg-card/50 border-gold/20">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('admin.users.allRoles')}</SelectItem>
                  <SelectItem value="admin">{t('admin.users.admins')}</SelectItem>
                  <SelectItem value="moderator">{t('admin.users.moderators')}</SelectItem>
                  <SelectItem value="mentor">{t('admin.users.mentors')}</SelectItem>
                  <SelectItem value="user">{t('admin.users.regularUsers')}</SelectItem>
                </SelectContent>
              </Select>

              <Button
                onClick={() => setShowBroadcastDialog(true)}
                variant="outline"
                className="border-gold/20 text-gold hover:bg-gold/10"
              >
                <Send className="w-4 h-4 mr-2" />
                {t('admin.users.broadcastMessage')}
              </Button>

              <Button
                onClick={() => fetchUsers()}
                variant="outline"
                size="icon"
                className="border-gold/20"
                disabled={isLoading}
              >
                <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
              </Button>

              {/* Bulk actions dropdown */}
              {selectedUsers.size > 0 && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="border-gold/20">
                      <MoreHorizontal className="w-4 h-4 mr-2" />
                      {selectedUsers.size} {t('admin.users.selected')}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => handleBulkAction('grant', 'mentor')}>
                      <MessageCircleHeart className="w-4 h-4 mr-2 text-emerald-400" />
                      {t('admin.users.grantMentor')}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleBulkAction('grant', 'moderator')}>
                      <Shield className="w-4 h-4 mr-2 text-cosmic" />
                      {t('admin.users.grantModerator')}
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleBulkAction('revoke', 'mentor')}>
                      <MessageCircleHeart className="w-4 h-4 mr-2 text-muted-foreground" />
                      {t('admin.users.revokeMentor')}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleBulkAction('revoke', 'moderator')}>
                      <Shield className="w-4 h-4 mr-2 text-muted-foreground" />
                      {t('admin.users.revokeModerator')}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>

            {/* Results count */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                {filteredUsers.length} {t('admin.users.usersCount')}
                {searchQuery && ` ${t('admin.users.filtered')}`}
              </span>
              {totalPages > 1 && (
                <span>{t('admin.users.page')} {currentPage} {t('admin.users.of')} {totalPages}</span>
              )}
            </div>
          </div>

          {/* Users list */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              {searchQuery || roleFilter !== 'all' 
                ? t('admin.users.noResults') 
                : t('admin.users.noUsers')}
            </div>
          ) : (
            <>
              {/* Select all header */}
              <div 
                className="flex items-center gap-3 px-4 py-2 rounded-lg bg-card/30 border border-gold/5"
              >
                <Checkbox
                  checked={selectedUsers.size === paginatedUsers.length && paginatedUsers.length > 0}
                  onCheckedChange={handleSelectAll}
                />
                <span className="text-xs text-muted-foreground">
                  {selectedUsers.size === paginatedUsers.length ? t('admin.users.deselectAll') : t('admin.users.selectAll')}
                </span>
              </div>

              {/* User cards */}
              <div className="space-y-2">
                {paginatedUsers.map((user) => (
                  <motion.div
                    key={user.id}
                    whileHover={{ x: 2 }}
                    className={cn(
                      'flex items-center gap-3 p-4 rounded-xl',
                      'bg-card/50 border border-gold/10 hover:border-gold/30',
                      'transition-all',
                      selectedUsers.has(user.user_id) && 'border-gold/40 bg-gold/5'
                    )}
                  >
                    <Checkbox
                      checked={selectedUsers.has(user.user_id)}
                      onCheckedChange={(checked) => handleSelectUser(user.user_id, !!checked)}
                      onClick={(e) => e.stopPropagation()}
                    />
                    
                    <div 
                      className="flex items-center gap-4 flex-1 cursor-pointer"
                      onClick={() => handleViewUser(user)}
                    >
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                        <UserCircle className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-display text-foreground text-sm">
                            {user.display_name || t('admin.users.noName')}
                          </h4>
                          {user.roles.some(r => r.role === 'admin') && (
                            <Crown className="w-3 h-3 text-gold flex-shrink-0" />
                          )}
                          {user.roles.some(r => r.role === 'moderator') && (
                            <Shield className="w-3 h-3 text-cosmic flex-shrink-0" />
                          )}
                          {user.roles.some(r => r.role === 'mentor') && (
                            <MessageCircleHeart className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                          )}
                        </div>
                        {user.email && (
                          <p className="text-xs text-gold truncate mt-0.5">
                            {user.email}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {getLanguageDisplayCode(user.preferred_language || 'pl')} • 
                          {new Date(user.created_at).toLocaleDateString(language)} • 
                          {user.journalCount || 0} {t('admin.users.entries')}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <Pagination className="pt-4">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        className={cn(currentPage === 1 && "pointer-events-none opacity-50")}
                      />
                    </PaginationItem>
                    
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum: number;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      
                      return (
                        <PaginationItem key={pageNum}>
                          <PaginationLink
                            onClick={() => setCurrentPage(pageNum)}
                            isActive={currentPage === pageNum}
                          >
                            {pageNum}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    })}
                    
                    <PaginationItem>
                      <PaginationNext 
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        className={cn(currentPage === totalPages && "pointer-events-none opacity-50")}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              )}
            </>
          )}
        </div>
      </div>

      {/* Bulk action confirmation dialog */}
      <AlertDialog open={showBulkActionDialog} onOpenChange={setShowBulkActionDialog}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle>
              {bulkAction?.type === 'grant' ? t('admin.users.grantRole') : t('admin.users.revokeRole')} - {selectedUsers.size} {t('admin.users.usersCount')}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.users.confirmBulk')
                .replace('{action}', bulkAction?.type === 'grant' ? t('admin.users.grantRole').toLowerCase() : t('admin.users.revokeRole').toLowerCase())
                .replace('{role}', bulkAction?.role || '')
                .replace('{count}', String(selectedUsers.size))
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('admin.users.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmBulkAction} className="bg-gold text-background">
              {t('admin.users.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Broadcast message dialog */}
      <BroadcastMessageDialog
        open={showBroadcastDialog}
        onOpenChange={setShowBroadcastDialog}
        totalUsers={users.length - 1}
      />
    </div>
  );
}

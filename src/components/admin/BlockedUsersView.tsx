import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Ban, Clock, Shield, Trash2, RefreshCw, User } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatDistanceToNow, format } from 'date-fns';
import { pl, enUS } from 'date-fns/locale';

interface BlockedUserAdmin {
  id: string;
  user_id: string;
  blocked_user_id: string;
  reason: string | null;
  created_at: string;
  expires_at: string | null;
  blocked_by: string | null;
  is_admin_block: boolean;
  block_type: string;
  blocked_user_name?: string;
  blocker_name?: string;
  blocked_by_user_name?: string;
}

interface BlockedUsersViewProps {
  onBack: () => void;
}

export function BlockedUsersView({ onBack }: BlockedUsersViewProps) {
  const { t, language } = useLanguage();
  const dateLocale = language === 'pl' ? pl : enUS;

  const [blocks, setBlocks] = useState<BlockedUserAdmin[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'expired'>('active');
  const [selectedBlock, setSelectedBlock] = useState<BlockedUserAdmin | null>(null);
  const [showUnblockConfirm, setShowUnblockConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showExtendDialog, setShowExtendDialog] = useState(false);
  const [extendDuration, setExtendDuration] = useState<string>('7d');
  const [customDays, setCustomDays] = useState<number>(1);
  const [customHours, setCustomHours] = useState<number>(0);

  const unknownUser = t('admin.blockedUsers.unknownUser');

  const isExpired = (expiresAt: string | null): boolean => {
    if (!expiresAt) return false;
    return new Date(expiresAt) < new Date();
  };

  const fetchBlocks = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('blocked_users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const blocksData = data || [];
      
      // Get unique user IDs
      const userIds = new Set<string>();
      blocksData.forEach(b => {
        userIds.add(b.blocked_user_id);
        userIds.add(b.user_id);
        if (b.blocked_by) userIds.add(b.blocked_by);
      });

      // Fetch profiles
      const { data: profiles } = await supabase
        .from('user_public_profiles')
        .select('user_id, display_name')
        .in('user_id', Array.from(userIds));

      const profileMap = new Map(
        profiles?.map(p => [p.user_id, p.display_name || unknownUser]) || []
      );

      const enrichedBlocks: BlockedUserAdmin[] = blocksData.map(b => ({
        ...b,
        blocked_user_name: profileMap.get(b.blocked_user_id) || unknownUser,
        blocker_name: profileMap.get(b.user_id) || unknownUser,
        blocked_by_user_name: b.blocked_by ? profileMap.get(b.blocked_by) || unknownUser : undefined
      }));

      setBlocks(enrichedBlocks);
    } catch (err) {
      console.error('Error fetching blocks:', err);
      toast.error('Error loading blocks');
    } finally {
      setLoading(false);
    }
  }, [unknownUser]);

  useEffect(() => {
    fetchBlocks();
  }, [fetchBlocks]);

  const filteredBlocks = blocks.filter(block => {
    if (filter === 'all') return true;
    const expired = isExpired(block.expires_at);
    return filter === 'expired' ? expired : !expired;
  });

  const handleUnblock = async () => {
    if (!selectedBlock) return;
    
    try {
      const { error } = await supabase
        .from('blocked_users')
        .delete()
        .eq('id', selectedBlock.id);

      if (error) throw error;
      
      toast.success(t('admin.blockedUsers.userUnblocked'));
      setShowUnblockConfirm(false);
      setSelectedBlock(null);
      fetchBlocks();
    } catch (err) {
      console.error('Error unblocking:', err);
      toast.error('Error unblocking user');
    }
  };

  const handleDelete = async () => {
    if (!selectedBlock) return;
    
    try {
      const { error } = await supabase
        .from('blocked_users')
        .delete()
        .eq('id', selectedBlock.id);

      if (error) throw error;
      
      toast.success(t('admin.blockedUsers.entryDeleted'));
      setShowDeleteConfirm(false);
      setSelectedBlock(null);
      fetchBlocks();
    } catch (err) {
      console.error('Error deleting:', err);
      toast.error('Error deleting entry');
    }
  };

  const calculateExpiresAt = (duration: string): string | null => {
    if (duration === 'permanent') return null;
    
    const now = new Date();
    switch (duration) {
      case '24h': return new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
      case '7d': return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();
      case '30d': return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
      case 'custom': {
        const totalMs = ((customDays * 24) + customHours) * 60 * 60 * 1000;
        if (totalMs <= 0) return null;
        return new Date(now.getTime() + totalMs).toISOString();
      }
      default: return null;
    }
  };

  const handleExtend = async () => {
    if (!selectedBlock) return;
    
    try {
      const newExpiresAt = calculateExpiresAt(extendDuration);
      
      const { error } = await supabase
        .from('blocked_users')
        .update({ 
          expires_at: newExpiresAt,
          block_type: extendDuration
        })
        .eq('id', selectedBlock.id);

      if (error) throw error;
      
      toast.success(t('admin.blockedUsers.blockExtended'));
      setShowExtendDialog(false);
      setSelectedBlock(null);
      fetchBlocks();
    } catch (err) {
      console.error('Error extending block:', err);
      toast.error('Error extending block');
    }
  };

  const formatTimeRemaining = (expiresAt: string | null): string => {
    if (!expiresAt) return t('admin.blockedUsers.permanent');
    
    const remaining = new Date(expiresAt).getTime() - Date.now();
    if (remaining <= 0) return t('admin.blockedUsers.expiredStatus');
    
    return formatDistanceToNow(new Date(expiresAt), { locale: dateLocale, addSuffix: false });
  };

  const getBlockTypeLabel = (blockType: string): string => {
    switch (blockType) {
      case '24h': return t('admin.blockedUsers.24h');
      case '7d': return t('admin.blockedUsers.7d');
      case '30d': return t('admin.blockedUsers.30d');
      case 'permanent': return t('admin.blockedUsers.permanent');
      default: return blockType;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-xl font-semibold">{t('admin.blockedUsers.title')}</h2>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">{t('admin.blockedUsers.filter')}:</span>
        <Select value={filter} onValueChange={(v) => setFilter(v as 'all' | 'active' | 'expired')}>
          <SelectTrigger className="w-[150px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('admin.blockedUsers.all')}</SelectItem>
            <SelectItem value="active">{t('admin.blockedUsers.active')}</SelectItem>
            <SelectItem value="expired">{t('admin.blockedUsers.expired')}</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon" onClick={fetchBlocks}>
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>

      {/* Blocks list */}
      <ScrollArea className="h-[calc(100vh-200px)]">
        {loading ? (
          <div className="text-center py-8 text-muted-foreground">{t('admin.blockedUsers.loading')}</div>
        ) : filteredBlocks.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">{t('admin.blockedUsers.noBlocks')}</div>
        ) : (
          <div className="space-y-3 pr-4">
            {filteredBlocks.map((block) => {
              const expired = isExpired(block.expires_at);
              
              return (
                <Card key={block.id} className={expired ? 'opacity-60' : ''}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        {/* Blocked user */}
                        <div className="flex items-center gap-2">
                          <Ban className="h-4 w-4 text-destructive" />
                          <span className="font-medium">{block.blocked_user_name}</span>
                          <Badge variant={expired ? 'secondary' : 'destructive'}>
                            {expired ? t('admin.blockedUsers.expiredStatus') : t('admin.blockedUsers.activeStatus')}
                          </Badge>
                        </div>

                        {/* Details grid */}
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <User className="h-3 w-3" />
                            <span>{t('admin.blockedUsers.blockedBy')}: </span>
                            <span className="text-foreground">
                              {block.is_admin_block ? (
                                <span className="flex items-center gap-1">
                                  <Shield className="h-3 w-3" />
                                  {block.blocked_by_user_name || 'Admin'}
                                </span>
                              ) : (
                                block.blocker_name
                              )}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{t('admin.blockedUsers.blockType')}: </span>
                            <span className="text-foreground">{getBlockTypeLabel(block.block_type)}</span>
                          </div>
                          
                          <div className="text-muted-foreground">
                            {t('admin.blockedUsers.createdAt')}: <span className="text-foreground">
                              {format(new Date(block.created_at), 'dd.MM.yyyy HH:mm', { locale: dateLocale })}
                            </span>
                          </div>
                          
                          <div className="text-muted-foreground">
                            {block.expires_at ? (
                              <>
                                {expired ? t('admin.blockedUsers.expiredStatus') : t('admin.blockedUsers.timeRemaining')}: <span className="text-foreground">
                                  {formatTimeRemaining(block.expires_at)}
                                </span>
                              </>
                            ) : (
                              <span className="text-foreground">{t('admin.blockedUsers.permanent')}</span>
                            )}
                          </div>
                        </div>

                        {/* Reason */}
                        {block.reason && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">{t('admin.blockedUsers.reason')}: </span>
                            <span>{block.reason}</span>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-2">
                        {!expired && (
                          <>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                setSelectedBlock(block);
                                setShowUnblockConfirm(true);
                              }}
                            >
                              {t('admin.blockedUsers.unblock')}
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                setSelectedBlock(block);
                                setExtendDuration('7d');
                                setShowExtendDialog(true);
                              }}
                            >
                              {t('admin.blockedUsers.extend')}
                            </Button>
                          </>
                        )}
                        {expired && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setSelectedBlock(block);
                              setShowDeleteConfirm(true);
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </ScrollArea>

      {/* Unblock confirm dialog */}
      <AlertDialog open={showUnblockConfirm} onOpenChange={setShowUnblockConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.blockedUsers.unblockConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.blockedUsers.unblockConfirmDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleUnblock}>{t('common.confirm')}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete confirm dialog */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('admin.blockedUsers.deleteConfirmTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.blockedUsers.deleteConfirmDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('common.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>{t('common.confirm')}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Extend dialog */}
      <Dialog open={showExtendDialog} onOpenChange={setShowExtendDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('admin.blockedUsers.extendTitle')}</DialogTitle>
            <DialogDescription>{t('admin.blockedUsers.extendDescription')}</DialogDescription>
          </DialogHeader>
          
          <RadioGroup value={extendDuration} onValueChange={setExtendDuration}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="24h" id="extend-24h" />
              <Label htmlFor="extend-24h">{t('admin.blockedUsers.24h')}</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="7d" id="extend-7d" />
              <Label htmlFor="extend-7d">{t('admin.blockedUsers.7d')}</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="30d" id="extend-30d" />
              <Label htmlFor="extend-30d">{t('admin.blockedUsers.30d')}</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="permanent" id="extend-permanent" />
              <Label htmlFor="extend-permanent">{t('admin.blockedUsers.makePermanent')}</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="custom" id="extend-custom" />
              <Label htmlFor="extend-custom">{t('admin.blockedUsers.customDuration')}</Label>
            </div>
          </RadioGroup>

          {/* Custom duration inputs */}
          {extendDuration === 'custom' && (
            <div className="flex gap-4 mt-2 ml-6">
              <div className="flex items-center gap-2">
                <Input 
                  type="number" 
                  min={0} 
                  max={365} 
                  value={customDays} 
                  onChange={(e) => setCustomDays(Math.max(0, Math.min(365, parseInt(e.target.value) || 0)))} 
                  className="w-20" 
                />
                <Label className="text-muted-foreground">{t('admin.blockedUsers.days')}</Label>
              </div>
              <div className="flex items-center gap-2">
                <Input 
                  type="number" 
                  min={0} 
                  max={23} 
                  value={customHours} 
                  onChange={(e) => setCustomHours(Math.max(0, Math.min(23, parseInt(e.target.value) || 0)))} 
                  className="w-20" 
                />
                <Label className="text-muted-foreground">{t('admin.blockedUsers.hours')}</Label>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExtendDialog(false)}>
              {t('common.cancel')}
            </Button>
            <Button 
              onClick={handleExtend}
              disabled={extendDuration === 'custom' && customDays === 0 && customHours === 0}
            >
              {t('common.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

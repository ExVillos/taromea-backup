import React, { useState, useEffect } from 'react';
import { User, Shield, Users, Ban, Calendar, MessageSquare, Mail, Cake, Star, MapPin, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { UserAvatar } from '@/components/UserAvatar';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBlockedUsers } from '@/hooks/useBlockedUsers';
import { supabase } from '@/integrations/supabase/client';
import { format } from 'date-fns';
import { pl, enUS } from 'date-fns/locale';
import { toast } from 'sonner';
import { zodiacSigns } from '@/utils/zodiacUtils';
import {
  Dialog,
  DialogContent,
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
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface PublicProfile {
  user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  avatar_type: string | null;
  created_at: string;
  email: string | null;
  birth_date: string | null;
  gender: string | null;
  zodiac_sign: string | null;
  birth_place: string | null;
  bio: string | null;
}

interface UserProfileDialogProps {
  userId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSendMessage?: (userId: string, userName: string) => void;
  currentUser: SupabaseUser | null;
}

export function UserProfileDialog({ 
  userId, 
  open, 
  onOpenChange, 
  onSendMessage, 
  currentUser 
}: UserProfileDialogProps) {
  const { language, t } = useLanguage();
  const { blockUser, isBlocked, refetch: refetchBlocked } = useBlockedUsers({ user: currentUser });
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showBlockDialog, setShowBlockDialog] = useState(false);
  const [blocking, setBlocking] = useState(false);
  const dateLocale = language === 'pl' ? pl : enUS;

  useEffect(() => {
    if (!userId || !open) {
      setProfile(null);
      setRoles([]);
      setLoading(true);
      return;
    }

    const fetchProfile = async () => {
      setLoading(true);
      try {
        const { data, error: rpcError } = await supabase.rpc('get_public_profile', {
          target_user_id: userId
        });

        if (rpcError) throw rpcError;
        if (data) setProfile(data as unknown as PublicProfile);

        const { data: rolesData } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', userId);

        setRoles(rolesData?.map(r => r.role) || []);
      } catch (err) {
        console.error('Error fetching profile:', err);
        toast.error(t('userProfile.loadingError'));
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId, open, t]);

  const handleBlockUser = async () => {
    if (!userId) return;
    
    if (isBlocked(userId)) {
      toast.info(t('userProfile.alreadyBlocked'));
      setShowBlockDialog(false);
      return;
    }

    setBlocking(true);
    const { error } = await blockUser(userId);
    setBlocking(false);
    
    if (error) {
      toast.error(error);
    } else {
      toast.success(t('userProfile.blocked'));
      await refetchBlocked();
    }
    setShowBlockDialog(false);
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return t('userProfile.admin');
      case 'mentor': return t('userProfile.mentor');
      case 'moderator': return t('userProfile.moderator');
      default: return t('userProfile.user');
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <Shield className="h-3 w-3" />;
      case 'mentor': return <Users className="h-3 w-3" />;
      default: return <User className="h-3 w-3" />;
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), 'PP', { locale: dateLocale });
    } catch {
      return dateStr;
    }
  };

  const getGenderLabel = (gender: string) => {
    switch (gender) {
      case 'male': return t('userProfile.genderMale');
      case 'female': return t('userProfile.genderFemale');
      case 'other': return t('userProfile.genderOther');
      default: return null;
    }
  };

  const getZodiacLabel = (signId: string) => {
    const sign = zodiacSigns.find(s => s.id === signId);
    if (!sign) return null;
    return `${sign.symbol} ${sign.name[language] || sign.name.en}`;
  };

  const userIsBlocked = userId ? isBlocked(userId) : false;
  const isOwnProfile = currentUser?.id === userId;

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t('userProfile.title')}</DialogTitle>
          </DialogHeader>

          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <UserAvatar
                  avatarUrl={profile?.avatar_url}
                  displayName={profile?.display_name}
                  size="xl"
                />

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">
                    {profile?.display_name || t('userProfile.unknownUser')}
                  </h2>

                  {roles.length > 0 && (
                    <div className="flex flex-wrap gap-2 justify-center">
                      {roles.map(role => (
                        <Badge key={role} variant="secondary" className="gap-1">
                          {getRoleIcon(role)}
                          {getRoleLabel(role)}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Extended profile info */}
                  <div className="space-y-1.5 text-sm text-muted-foreground">
                    {profile?.email && (
                      <p className="flex items-center justify-center gap-1.5">
                        <Mail className="h-4 w-4" />
                        {profile.email}
                      </p>
                    )}
                    {profile?.birth_date && (
                      <p className="flex items-center justify-center gap-1.5">
                        <Cake className="h-4 w-4" />
                        {formatDate(profile.birth_date)}
                      </p>
                    )}
                    {profile?.gender && getGenderLabel(profile.gender) && (
                      <p className="flex items-center justify-center gap-1.5">
                        <User className="h-4 w-4" />
                        {getGenderLabel(profile.gender)}
                      </p>
                    )}
                    {profile?.zodiac_sign && (
                      <p className="flex items-center justify-center gap-1.5">
                        {getZodiacLabel(profile.zodiac_sign)}
                      </p>
                    )}
                    {profile?.birth_place && (
                      <p className="flex items-center justify-center gap-1.5">
                        <MapPin className="h-4 w-4" />
                        {profile.birth_place}
                      </p>
                    )}
                    {profile?.created_at && (
                      <p className="flex items-center justify-center gap-1.5">
                        <Calendar className="h-4 w-4" />
                        {t('userProfile.memberSince')}: {formatDate(profile.created_at)}
                      </p>
                    )}
                  </div>
                  {/* Bio */}
                  {profile?.bio && (
                    <div className="text-sm text-muted-foreground text-center px-2 pt-2 border-t border-border/40">
                      <BookOpen className="h-3.5 w-3.5 inline mr-1 opacity-60" />
                      <span className="italic">{profile.bio}</span>
                    </div>
                  )}
                </div>
              </div>

              {!isOwnProfile && userId && (
                <div className="space-y-3">
                  {onSendMessage && (
                    <Button 
                      onClick={() => onSendMessage(userId, profile?.display_name || t('userProfile.unknownUser'))}
                      className="w-full"
                      disabled={userIsBlocked}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      {t('userProfile.sendMessage')}
                    </Button>
                  )}

                  <Button 
                    variant="outline" 
                    onClick={() => setShowBlockDialog(true)}
                    disabled={userIsBlocked}
                    className="w-full text-destructive hover:text-destructive"
                  >
                    <Ban className="h-4 w-4 mr-2" />
                    {userIsBlocked ? t('userProfile.alreadyBlocked') : t('userProfile.blockUser')}
                  </Button>
                </div>
              )}

              <Button 
                variant="outline" 
                onClick={() => onOpenChange(false)}
                className="w-full"
              >
                {t('userProfile.close')}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={showBlockDialog} onOpenChange={setShowBlockDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('userProfile.blockTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('userProfile.blockDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={blocking}>{t('userProfile.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={(e) => {
                e.preventDefault();
                handleBlockUser();
              }}
              disabled={blocking}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {blocking ? '...' : t('userProfile.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
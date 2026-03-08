import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from './use-toast';

export interface UserProfile {
  id: string;
  user_id: string;
  display_name: string | null;
  favorite_mentor_id: string | null;
  preferred_language: string | null;
  sound_enabled: boolean | null;
  created_at: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: 'admin' | 'moderator' | 'mentor' | 'user';
  created_at: string;
}

export interface UserSubscription {
  plan_type: 'free' | 'premium' | 'trial';
  expires_at: string | null;
  started_at?: string;
  cancelled_at?: string | null;
  stripe_subscription_id?: string | null;
}

export interface UserWithRoles extends UserProfile {
  email: string | null;
  roles: UserRole[];
  journalCount?: number;
  subscription?: UserSubscription;
}

export function useUserManagement() {
  const { toast } = useToast();
  const [users, setUsers] = useState<UserWithRoles[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserWithRoles | null>(null);

  const fetchUsers = useCallback(async (): Promise<UserWithRoles[]> => {
    setIsLoading(true);
    try {
      // Call edge function to get users with emails
      const { data, error } = await supabase.functions.invoke('get-users-with-emails');

      if (error) throw error;

      const usersData: UserWithRoles[] = data?.users || [];
      setUsers(usersData);
      return usersData;
    } catch (err) {
      console.error('Error fetching users:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się pobrać listy użytkowników',
        variant: 'destructive'
      });
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  const grantRole = useCallback(async (userId: string, role: 'admin' | 'moderator' | 'mentor' | 'user') => {
    try {
      // Check if role already exists
      const existingRole = users.find(u => u.user_id === userId)?.roles.find(r => r.role === role);
      if (existingRole) {
        toast({
          title: 'Informacja',
          description: 'Użytkownik ma już tę rolę'
        });
        return false;
      }

      const { error } = await supabase
        .from('user_roles')
        .insert({
          user_id: userId,
          role: role
        });

      if (error) throw error;

      // Refresh users
      await fetchUsers();

      toast({
        title: 'Sukces',
        description: `Przyznano rolę ${role}`
      });
      return true;
    } catch (err) {
      console.error('Error granting role:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się przyznać roli',
        variant: 'destructive'
      });
      return false;
    }
  }, [users, fetchUsers, toast]);

  const revokeRole = useCallback(async (userId: string, role: 'admin' | 'moderator' | 'mentor' | 'user') => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId)
        .eq('role', role);

      if (error) throw error;

      // Refresh users
      await fetchUsers();

      toast({
        title: 'Sukces',
        description: `Odebrano rolę ${role}`
      });
      return true;
    } catch (err) {
      console.error('Error revoking role:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się odebrać roli',
        variant: 'destructive'
      });
      return false;
    }
  }, [fetchUsers, toast]);

  const grantPremium = useCallback(async (userId: string, expiresAt?: Date): Promise<UserWithRoles[] | null> => {
    try {
      const { error } = await supabase
        .from('user_subscriptions')
        .upsert({
          user_id: userId,
          plan_type: 'premium',
          started_at: new Date().toISOString(),
          expires_at: expiresAt ? expiresAt.toISOString() : null,
          cancelled_at: null
        }, {
          onConflict: 'user_id'
        });

      if (error) throw error;

      // Refresh users and return the updated list
      const updatedUsers = await fetchUsers();

      toast({
        title: 'Sukces',
        description: expiresAt 
          ? `Nadano konto Premium do ${expiresAt.toLocaleDateString('pl')}`
          : 'Nadano konto Premium (bezterminowo)'
      });
      return updatedUsers;
    } catch (err) {
      console.error('Error granting premium:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się nadać konta Premium',
        variant: 'destructive'
      });
      return null;
    }
  }, [fetchUsers, toast]);

  const revokePremium = useCallback(async (userId: string): Promise<UserWithRoles[] | null> => {
    try {
      const { error } = await supabase
        .from('user_subscriptions')
        .upsert({
          user_id: userId,
          plan_type: 'free',
          expires_at: null,
          cancelled_at: new Date().toISOString()
        }, {
          onConflict: 'user_id'
        });

      if (error) throw error;

      // Refresh users and return the updated list
      const updatedUsers = await fetchUsers();

      toast({
        title: 'Sukces',
        description: 'Odebrano konto Premium'
      });
      return updatedUsers;
    } catch (err) {
      console.error('Error revoking premium:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się odebrać konta Premium',
        variant: 'destructive'
      });
      return null;
    }
  }, [fetchUsers, toast]);

  const deleteUser = useCallback(async (userId: string) => {
    try {
      const { error } = await supabase.functions.invoke('delete-user', {
        body: { userId }
      });

      if (error) throw error;

      // Refresh users
      await fetchUsers();

      toast({
        title: 'Sukces',
        description: 'Użytkownik został usunięty'
      });
      return true;
    } catch (err) {
      console.error('Error deleting user:', err);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć użytkownika',
        variant: 'destructive'
      });
      return false;
    }
  }, [fetchUsers, toast]);

  const getUserJournalEntries = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('journal_entries')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Error fetching user journal entries:', err);
      return [];
    }
  }, []);

  return {
    users,
    isLoading,
    selectedUser,
    setSelectedUser,
    fetchUsers,
    grantRole,
    revokeRole,
    grantPremium,
    revokePremium,
    deleteUser,
    getUserJournalEntries
  };
}

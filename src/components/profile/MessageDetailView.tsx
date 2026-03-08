import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Reply, User, Shield, Users, Ban } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { censorProfanity } from '@/lib/profanityFilter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserMessage } from '@/hooks/useUserMessages';
import { useBlockedUsers } from '@/hooks/useBlockedUsers';
import { format } from 'date-fns';
import { pl, enUS } from 'date-fns/locale';
import { toast } from 'sonner';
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

interface MessageDetailViewProps {
  message: UserMessage;
  onBack: () => void;
  onReply: () => void;
  user: import('@supabase/supabase-js').User | null;
}

export function MessageDetailView({ message, onBack, onReply, user }: MessageDetailViewProps) {
  const { t, language } = useLanguage();
  const { blockUser, isBlocked } = useBlockedUsers({ user });
  const [showBlockDialog, setShowBlockDialog] = useState(false);
  const [blocking, setBlocking] = useState(false);
  const dateLocale = language === 'pl' ? pl : enUS;

  const getRecipientTypeLabel = (type: string) => {
    switch (type) {
      case 'admin': return t('messageDetail.admin');
      case 'mentor': return t('messageDetail.mentor');
      case 'system': return t('messageDetail.system');
      default: return t('messageDetail.user');
    }
  };

  const getRecipientTypeIcon = (type: string) => {
    switch (type) {
      case 'admin': return <Shield className="h-4 w-4" />;
      case 'mentor': return <Users className="h-4 w-4" />;
      case 'system': return <Shield className="h-4 w-4" />;
      default: return <User className="h-4 w-4" />;
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      return format(new Date(dateStr), 'PPpp', { locale: dateLocale });
    } catch {
      return dateStr;
    }
  };

  const handleBlockUser = async () => {
    if (isBlocked(message.sender_id)) {
      toast.info(t('messageDetail.alreadyBlocked'));
      setShowBlockDialog(false);
      return;
    }

    setBlocking(true);
    const { error } = await blockUser(message.sender_id);
    setBlocking(false);
    setShowBlockDialog(false);

    if (error) {
      toast.error(error);
    } else {
      toast.success(t('messageDetail.blocked'));
      onBack();
    }
  };

  const senderIsBlocked = isBlocked(message.sender_id);
  const isSystemMessage = message.recipient_type === 'system';
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-background"
    >
      <PageHeader title={message.subject} onBack={onBack} />

      <div className="p-4 space-y-6">
        {/* Message Header */}
        <div className="space-y-3 pb-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="gap-1">
              {getRecipientTypeIcon(message.recipient_type)}
              {getRecipientTypeLabel(message.recipient_type)}
            </Badge>
          </div>

          <div className="space-y-1 text-sm">
            <p>
              <span className="text-muted-foreground">{t('messageDetail.from')}:</span>{' '}
              <span className="font-medium">{message.sender_name || 'Unknown'}</span>
            </p>
            <p>
              <span className="text-muted-foreground">{t('messageDetail.to')}:</span>{' '}
              <span className="font-medium">{message.recipient_name || 'Unknown'}</span>
            </p>
            <p>
              <span className="text-muted-foreground">{t('messageDetail.date')}:</span>{' '}
              <span>{formatDate(message.created_at)}</span>
            </p>
          </div>
        </div>

        {/* Message Content */}
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="whitespace-pre-wrap">{censorProfanity(message.content)}</p>
        </div>

        {/* Actions - hide for system messages */}
        {!isSystemMessage && (
          <div className="flex gap-3 pt-4">
            <Button onClick={onReply} className="flex-1">
              <Reply className="h-4 w-4 mr-2" />
              {t('messageDetail.reply')}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setShowBlockDialog(true)}
              disabled={senderIsBlocked}
              className="text-destructive hover:text-destructive"
            >
              <Ban className="h-4 w-4 mr-2" />
              {t('messageDetail.blockUser')}
            </Button>
          </div>
        )}
      </div>

      {/* Block confirmation dialog */}
      <AlertDialog open={showBlockDialog} onOpenChange={setShowBlockDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('messageDetail.blockTitle')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('messageDetail.blockDescription')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={blocking}>{t('messageDetail.cancel')}</AlertDialogCancel>
            <AlertDialogAction 
              onClick={(e) => {
                e.preventDefault();
                handleBlockUser();
              }}
              disabled={blocking}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {blocking ? '...' : t('messageDetail.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
}

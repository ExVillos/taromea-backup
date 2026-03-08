import React, { useState, useEffect, forwardRef } from 'react';
import { User, Shield, Send, Search, Crown, MessageCircleHeart } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useLanguage } from '@/contexts/LanguageContext';
import { useUserMessages, UserMessage, RecipientType } from '@/hooks/useUserMessages';
import { toast } from 'sonner';

interface ComposeMessageDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  replyTo?: UserMessage | null;
}

interface Recipient {
  id: string;
  name: string;
  isAdmin?: boolean;
  roles?: string[];
}

export const ComposeMessageDialog = forwardRef<HTMLDivElement, ComposeMessageDialogProps>(
  function ComposeMessageDialog({ open, onOpenChange, replyTo }, ref) {
    const { t } = useLanguage();
    const { sendMessage, getAdminUsers, searchUsers } = useUserMessages();
    
    const [recipientType, setRecipientType] = useState<RecipientType>('user');
    const [selectedRecipient, setSelectedRecipient] = useState<Recipient | null>(null);
    const [subject, setSubject] = useState('');
    const [content, setContent] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<Recipient[]>([]);
    const [sending, setSending] = useState(false);

    useEffect(() => {
      if (open) {
        // If replying, set the recipient
        if (replyTo) {
          setRecipientType(replyTo.recipient_type);
          setSelectedRecipient({ id: replyTo.sender_id, name: replyTo.sender_name || '' });
          setSubject(`Re: ${replyTo.subject}`);
        }
      } else {
        // Reset form when dialog closes
        setRecipientType('user');
        setSelectedRecipient(null);
        setSubject('');
        setContent('');
        setSearchQuery('');
        setSearchResults([]);
      }
    }, [open, replyTo]);

    useEffect(() => {
      if (recipientType === 'user' && searchQuery.length >= 2) {
        const debounce = setTimeout(() => {
          searchUsers(searchQuery).then(setSearchResults);
        }, 300);
        return () => clearTimeout(debounce);
      } else {
        setSearchResults([]);
      }
    }, [searchQuery, recipientType, searchUsers]);

    const handleSend = async () => {
      if (!selectedRecipient) {
        toast.error(t('message.recipientRequired'));
        return;
      }
      if (!subject.trim()) {
        toast.error(t('message.subjectRequired'));
        return;
      }
      if (!content.trim()) {
        toast.error(t('message.contentRequired'));
        return;
      }

      setSending(true);

      // Handle sending to all admins
      if (recipientType === 'admin' && selectedRecipient.id === 'all_admins') {
        const adminList = await getAdminUsers();
        
        if (adminList.length === 0) {
          toast.error(t('message.noAdminsFound'));
          setSending(false);
          return;
        }

        let hasError = false;
        for (const admin of adminList) {
          const { error } = await sendMessage(
            admin.id,
            'admin',
            subject.trim(),
            content.trim(),
            replyTo?.id
          );
          if (error) hasError = true;
        }

        if (hasError) {
          toast.error(t('message.error'));
        } else {
          toast.success(t('message.success'));
          onOpenChange(false);
        }
      } else {
        // Standard logic for single recipient
        const { error } = await sendMessage(
          selectedRecipient.id,
          recipientType,
          subject.trim(),
          content.trim(),
          replyTo?.id
        );

        if (error) {
          toast.error(t('message.error'));
        } else {
          toast.success(t('message.success'));
          onOpenChange(false);
        }
      }
      
      setSending(false);
    };

    const handleTabChange = (value: string) => {
      setRecipientType(value as RecipientType);
      if (value === 'admin') {
        setSelectedRecipient({ id: 'all_admins', name: t('message.allAdministrators') });
      } else {
        setSelectedRecipient(null);
      }
    };

    const renderRecipientList = (recipients: Recipient[]) => {
      if (recipients.length === 0) {
        return (
          <div className="text-center py-4 text-muted-foreground text-sm">
            {t('message.noResults')}
          </div>
        );
      }

      return (
        <div className="space-y-1">
          {recipients.map(recipient => (
            <button
              key={recipient.id}
              onClick={() => setSelectedRecipient(recipient)}
              className={`w-full text-left p-2 rounded-lg transition-colors ${
                selectedRecipient?.id === recipient.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm">{recipient.name}</span>
                {recipient.roles?.includes('admin') && (
                  <Crown className="h-3 w-3 text-yellow-500" />
                )}
                {recipient.roles?.includes('moderator') && (
                  <Shield className="h-3 w-3 text-blue-400" />
                )}
                {recipient.roles?.includes('mentor') && (
                  <MessageCircleHeart className="h-3 w-3 text-emerald-400" />
                )}
              </div>
            </button>
          ))}
        </div>
      );
    };

    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent ref={ref} className="max-w-md flex flex-col">
          <DialogHeader>
            <DialogTitle>{t('message.newMessage')}</DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            {/* Recipient Type Tabs */}
            <Tabs value={recipientType} onValueChange={handleTabChange}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="user">
                  <User className="h-4 w-4 mr-1" />
                  {t('message.user')}
                </TabsTrigger>
                <TabsTrigger value="admin">
                  <Shield className="h-4 w-4 mr-1" />
                  {t('message.admin')}
                </TabsTrigger>
              </TabsList>

              <div className="mt-3">
                <Label>{t('message.recipient')}</Label>
                
                {/* Admin tab - show info message */}
                {recipientType === 'admin' && (
                  <div className="mt-2 p-4 bg-primary/10 rounded-lg text-center">
                    <Shield className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <p className="text-sm text-muted-foreground">
                      {t('message.toAllAdmins')}
                    </p>
                  </div>
                )}

                {/* User tab - show selected or search */}
                {recipientType === 'user' && selectedRecipient && (
                  <div className="mt-2 p-2 bg-primary/10 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{selectedRecipient.name}</span>
                      {selectedRecipient.isAdmin && (
                        <Shield className="h-3 w-3 text-primary" />
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedRecipient(null)}
                    >
                      ×
                    </Button>
                  </div>
                )}

                {recipientType === 'user' && !selectedRecipient && (
                  <div className="mt-2 border rounded-lg p-2">
                    <TabsContent value="user" className="mt-0">
                      <div className="relative mb-2">
                        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder={t('message.searchUser')}
                          className="pl-8"
                        />
                      </div>
                      {searchQuery.length >= 1 && (
                        <ScrollArea className="max-h-24">
                          {renderRecipientList(searchResults)}
                        </ScrollArea>
                      )}
                      {searchQuery.length < 1 && (
                        <p className="text-xs text-muted-foreground text-center py-1">
                          {t('message.searchUser')}
                        </p>
                      )}
                    </TabsContent>
                  </div>
                )}
              </div>
            </Tabs>

            {/* Subject */}
            <div className="space-y-1">
              <Label htmlFor="subject">{t('message.subject')}</Label>
              <Input
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                maxLength={100}
              />
            </div>

            {/* Content */}
            <div className="space-y-1">
              <Label htmlFor="content">{t('message.content')}</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[120px] resize-none"
                maxLength={1000}
              />
              <p className="text-xs text-muted-foreground text-right">
                {content.length}/1000
              </p>
            </div>
          </div>

          <Button onClick={handleSend} disabled={sending} className="w-full mt-4">
            <Send className="h-4 w-4 mr-2" />
            {sending ? '...' : t('message.send')}
          </Button>
        </DialogContent>
      </Dialog>
    );
  }
);

ComposeMessageDialog.displayName = 'ComposeMessageDialog';

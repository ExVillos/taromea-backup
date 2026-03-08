import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Loader2, Users, AlertTriangle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';

interface BroadcastMessageDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  totalUsers: number;
}

export function BroadcastMessageDialog({ 
  open, 
  onOpenChange,
  totalUsers 
}: BroadcastMessageDialogProps) {
  const { t } = useLanguage();
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = async () => {
    if (!subject.trim() || !content.trim()) {
      toast.error(t('broadcast.fillRequired'));
      return;
    }

    setIsSending(true);
    try {
      const { data, error } = await supabase.functions.invoke('send-broadcast-message', {
        body: { subject: subject.trim(), content: content.trim() }
      });

      if (error) throw error;

      toast.success(`${t('broadcast.success')} ${data.sent} ${t('broadcast.users')}`);
      setSubject('');
      setContent('');
      setShowConfirm(false);
      onOpenChange(false);
    } catch (err) {
      console.error('Error sending broadcast:', err);
      toast.error(t('broadcast.error'));
    } finally {
      setIsSending(false);
    }
  };

  const handleClose = () => {
    if (isSending) return;
    setSubject('');
    setContent('');
    setShowConfirm(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-gold/20">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Mail className="w-5 h-5 text-gold" />
            {t('broadcast.title')}
          </DialogTitle>
          <DialogDescription>
            {t('broadcast.description')}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Recipients info */}
          <div className="flex items-center gap-2 p-3 rounded-lg bg-gold/10 border border-gold/20">
            <Users className="w-4 h-4 text-gold" />
            <span className="text-sm text-foreground">
              {t('broadcast.recipients')}: <strong>{totalUsers}</strong> {t('broadcast.users')}
            </span>
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <Label htmlFor="subject">{t('broadcast.subject')}</Label>
            <Input
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={t('broadcast.subjectPlaceholder')}
              className="bg-background/50 border-gold/20"
              disabled={isSending}
              maxLength={200}
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">{t('broadcast.content')}</Label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t('broadcast.contentPlaceholder')}
              className="bg-background/50 border-gold/20 min-h-[150px] resize-none"
              disabled={isSending}
              maxLength={5000}
            />
            <p className="text-xs text-muted-foreground text-right">
              {content.length}/5000
            </p>
          </div>

          {/* Confirmation section */}
          {!showConfirm ? (
            <Button
              onClick={() => setShowConfirm(true)}
              disabled={!subject.trim() || !content.trim() || isSending}
              className="w-full bg-gold hover:bg-gold/90 text-background"
            >
              <Send className="w-4 h-4 mr-2" />
              {t('broadcast.prepare')}
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <p className="text-sm text-amber-200">
                  {t('broadcast.warning')} <strong>{totalUsers}</strong> {t('broadcast.warningUsers')}
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowConfirm(false)}
                  disabled={isSending}
                  className="flex-1 border-gold/20"
                >
                  {t('broadcast.cancel')}
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={isSending}
                  className="flex-1 bg-gold hover:bg-gold/90 text-background"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      {t('broadcast.sending')}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      {t('broadcast.sendNow')}
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

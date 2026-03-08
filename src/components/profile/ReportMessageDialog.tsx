import React, { useState } from 'react';
import { Flag, AlertTriangle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ReportMessageDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  conversationPartnerId: string;
  conversationPartnerName: string;
  userId: string;
  latestMessageId?: string;
}

const reportReasonKeys = [
  'spam',
  'harassment',
  'hate_speech',
  'threats',
  'inappropriate',
  'other',
] as const;

export function ReportMessageDialog({
  open,
  onOpenChange,
  conversationPartnerId,
  conversationPartnerName,
  userId,
  latestMessageId,
}: ReportMessageDialogProps) {
  const { t, language } = useLanguage();
  const [reason, setReason] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const descriptionText = language === 'pl' 
    ? `Zgłaszasz rozmowę z użytkownikiem ${conversationPartnerName}. Wybierz powód zgłoszenia.`
    : `You are reporting a conversation with ${conversationPartnerName}. Select the reason for reporting.`;

  const handleSubmit = async () => {
    if (!reason) {
      toast.error(t('report.selectReasonError'));
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.from('message_reports').insert({
        message_id: latestMessageId || null,
        conversation_partner_id: conversationPartnerId,
        reporter_id: userId,
        reported_user_id: conversationPartnerId,
        reason,
        description: description.trim() || null,
      });

      if (error) throw error;

      toast.success(t('report.success'), {
        description: t('report.successDesc'),
      });

      onOpenChange(false);
      setReason('');
      setDescription('');
    } catch (err) {
      console.error('Error submitting report:', err);
      toast.error(t('report.error'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Flag className="h-5 w-5 text-destructive" />
            {t('report.title')}
          </DialogTitle>
          <DialogDescription>{descriptionText}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">{t('report.selectReason')}</Label>
            <RadioGroup value={reason} onValueChange={setReason}>
              {reportReasonKeys.map((r) => (
                <div key={r} className="flex items-center space-x-2">
                  <RadioGroupItem value={r} id={r} />
                  <Label htmlFor={r} className="cursor-pointer">
                    {t(`report.reasons.${r}`)}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">{t('report.additionalInfo')}</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('report.additionalPlaceholder')}
              className="min-h-[80px] resize-none"
            />
          </div>

          <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
            <p className="text-xs text-muted-foreground">
              {t('report.falseWarning')}
            </p>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>
            {t('common.cancel')}
          </Button>
          <Button onClick={handleSubmit} disabled={submitting} variant="destructive">
            {submitting ? (
              <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
            ) : (
              t('report.submit')
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

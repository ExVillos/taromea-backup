import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { EmojiPicker } from './EmojiPicker';
import { useLanguage } from '@/contexts/LanguageContext';

interface NoteEditorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (title: string, content: string) => void;
  initialTitle?: string;
  initialContent?: string;
  mode?: 'create' | 'edit';
}

export function NoteEditorModal({ 
  open, 
  onOpenChange, 
  onSave, 
  initialTitle = '', 
  initialContent = '',
  mode = 'create'
}: NoteEditorModalProps) {
  const { t } = useLanguage();
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSave = () => {
    if (title.trim()) {
      onSave(title.trim(), content);
      setTitle('');
      setContent('');
      onOpenChange(false);
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    if (textareaRef.current) {
      const start = textareaRef.current.selectionStart;
      const end = textareaRef.current.selectionEnd;
      const newContent = content.substring(0, start) + emoji + content.substring(end);
      setContent(newContent);
      
      // Move cursor after emoji
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + emoji.length;
          textareaRef.current.selectionEnd = start + emoji.length;
          textareaRef.current.focus();
        }
      }, 0);
    } else {
      setContent(content + emoji);
    }
  };

  const handleClose = () => {
    setTitle(initialTitle);
    setContent(initialContent);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-card border-gold/20 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-gold">
            {mode === 'create' ? t('journal.newNote') : t('common.edit')}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="note-title">{t('journal.noteTitle')}</Label>
            <Input
              id="note-title"
              value={title}
              onChange={(e) => setTitle(e.target.value.slice(0, 50))}
              placeholder={t('journal.noteTitlePlaceholder')}
              className="bg-card/50 border-gold/20 focus:border-gold/50"
              maxLength={50}
            />
            <span className="text-xs text-muted-foreground text-right block mt-1">{title.length}/50</span>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="note-content">{t('journal.noteContent')}</Label>
              <EmojiPicker onSelect={handleEmojiSelect} />
            </div>
            <Textarea
              ref={textareaRef}
              id="note-content"
              value={content}
              onChange={(e) => setContent(e.target.value.slice(0, 5000))}
              placeholder={t('journal.noteContentPlaceholder')}
              className="min-h-[150px] bg-card/50 border-gold/20 focus:border-gold/50"
              maxLength={5000}
            />
            <span className="text-xs text-muted-foreground text-right block mt-1">{content.length}/5000</span>
          </div>
        </div>
        
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleClose}>
            {t('common.cancel')}
          </Button>
          <Button 
            variant="mystical" 
            onClick={handleSave}
            disabled={!title.trim()}
          >
            {t('common.save')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

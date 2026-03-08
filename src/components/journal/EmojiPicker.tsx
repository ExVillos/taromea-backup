import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Smile } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
  className?: string;
}

const tarotEmojis = [
  '🌙', '⭐', '✨', '🔮', '🌟', '🌞', '💫', '🃏',
  '🎴', '🌿', '🕯️', '🌸', '💎', '🦋', '🌈', '🔥',
  '💧', '🌬️', '🌍', '❤️', '💜', '🖤', '☯️', '🌻',
  '🌹', '🍀', '🪷', '🧿', '👁️', '🌀', '⚡', '🌊',
  '🦉', '🐍', '🦅', '🦁', '🐺', '🦚', '🕊️', '🐲'
];

export function EmojiPicker({ onSelect, className }: EmojiPickerProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const handleSelect = (emoji: string) => {
    onSelect(emoji);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={className}
          type="button"
          title={t('journal.addEmoji')}
        >
          <Smile className="w-4 h-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className="w-64 p-2 bg-card border-gold/20"
        align="end"
      >
        <div className="grid grid-cols-8 gap-1">
          {tarotEmojis.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => handleSelect(emoji)}
              className="w-7 h-7 flex items-center justify-center text-lg hover:bg-gold/10 rounded transition-colors"
            >
              {emoji}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}

import { useState } from 'react';
import { HelpCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useFlowGuidance } from '@/hooks/useFlowGuidance';
import { CustomField } from '@/hooks/useCustomSpreads';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface FieldHelpButtonProps {
  field: CustomField;
  spreadName: string;
  className?: string;
}

export function FieldHelpButton({ field, spreadName, className }: FieldHelpButtonProps) {
  const { language, t } = useLanguage();
  const { getFieldHelp, isLoading } = useFlowGuidance();
  const [helpText, setHelpText] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChange = async (open: boolean) => {
    setIsOpen(open);
    if (open && !helpText) {
      const result = await getFieldHelp(field, spreadName, language);
      if (result?.message) {
        setHelpText(result.message);
      }
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("h-5 w-5 text-muted-foreground hover:text-gold", className)}
        >
          <HelpCircle className="w-3.5 h-3.5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        side="top" 
        align="end" 
        className="w-64 p-3 bg-card/95 backdrop-blur-sm border-gold/20"
      >
        {isLoading ? (
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-xs">{t('fieldHelp.loading')}</span>
          </div>
        ) : helpText ? (
          <p className="text-xs text-foreground leading-relaxed">{helpText}</p>
        ) : (
          <p className="text-xs text-muted-foreground">{t('fieldHelp.default')}</p>
        )}
      </PopoverContent>
    </Popover>
  );
}

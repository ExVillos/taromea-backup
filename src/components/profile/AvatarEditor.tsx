import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Upload, Wand2, ChevronLeft } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { useProfile, AvatarType } from '@/hooks/useProfile';
import { useSignedUrl, clearSignedUrlCache } from '@/hooks/useSignedUrl';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { majorArcana, allTarotCards } from '@/data/tarotCards';
import { deckStyles, DeckStyle } from '@/data/deckStyles';
import { TarotCard } from '@/components/TarotCard';

// Helper function to generate card back pattern (copied from TarotCard for preview)
const getCardBackPattern = (deckStyle: DeckStyle): string => {
  const primary = `hsl(${deckStyle.backPrimaryColor})`;
  const secondary = `hsl(${deckStyle.backSecondaryColor})`;
  const accent = `hsl(${deckStyle.backAccentColor})`;
  
  switch (deckStyle.backPattern) {
    case 'geometric':
      return `linear-gradient(45deg, ${primary} 25%, transparent 25%), 
              linear-gradient(-45deg, ${primary} 25%, transparent 25%), 
              linear-gradient(45deg, transparent 75%, ${secondary} 75%), 
              linear-gradient(-45deg, transparent 75%, ${secondary} 75%), 
              ${primary}`;
    case 'mystical':
      return `radial-gradient(circle at 50% 50%, ${secondary} 0%, transparent 50%), 
              radial-gradient(circle at 20% 20%, ${accent} 0%, transparent 30%), 
              radial-gradient(circle at 80% 80%, ${accent} 0%, transparent 30%), 
              ${primary}`;
    case 'cosmic':
      return `radial-gradient(ellipse at top, ${secondary} 0%, transparent 50%), 
              radial-gradient(ellipse at bottom, ${accent} 0%, transparent 50%), 
              ${primary}`;
    case 'modern':
      return `linear-gradient(180deg, ${primary} 0%, ${secondary} 100%)`;
    case 'nature':
      return `linear-gradient(135deg, ${primary} 0%, ${secondary} 50%, ${accent} 100%)`;
    case 'organic':
      return `radial-gradient(circle at 30% 30%, ${secondary} 0%, transparent 40%), 
              radial-gradient(circle at 70% 70%, ${accent} 0%, transparent 40%), 
              ${primary}`;
    case 'minimal':
    default:
      return `linear-gradient(180deg, ${primary} 0%, ${secondary} 100%)`;
  }
};

interface AvatarEditorProps {
  onBack: () => void;
}

export function AvatarEditor({ onBack }: AvatarEditorProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { profile, setAvatar } = useProfile();
  const [showTarotPicker, setShowTarotPicker] = useState(false);
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Use signed URL for current avatar display
  const { signedUrl: avatarSignedUrl } = useSignedUrl(profile?.avatar_url);

  const getInitials = () => {
    const name = profile?.display_name || user?.email || '';
    return name.substring(0, 2).toUpperCase();
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !user) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error(t('avatar.invalidFile'));
      return;
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.error(t('avatar.fileTooLarge'));
      return;
    }

    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}/avatar_${Date.now()}.${fileExt}`;

      // Remove old avatar file if exists
      if (profile?.avatar_url) {
        const parsed = profile.avatar_url.replace(/^avatars\//, '');
        await supabase.storage.from('avatars').remove([parsed]);
      }

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const avatarPath = `avatars/${fileName}`;
      clearSignedUrlCache();
      await setAvatar(avatarPath, 'image');

      toast.success(t('avatar.uploadSuccess'));
    } catch (err) {
      console.error('Error uploading avatar:', err);
      toast.error(t('avatar.uploadError'));
    } finally {
      setUploading(false);
    }
  };

const handleTarotCardSelect = async (cardId: string) => {
    if (!selectedDeckId) return;
    
    try {
      // Fetch the generated image URL from database
      const { data } = await supabase
        .from('generated_card_images')
        .select('image_url')
        .eq('deck_style_id', selectedDeckId)
        .eq('card_id', cardId)
        .maybeSingle();
      
      const cardImageUrl = data?.image_url || `/tarot/${cardId}.jpg`;
      clearSignedUrlCache();
      await setAvatar(cardImageUrl, 'tarot_card');
      
      setSelectedDeckId(null);
      setShowTarotPicker(false);
      toast.success(t('avatar.uploadSuccess'));
    } catch (err) {
      console.error('Error setting tarot avatar:', err);
      toast.error(t('avatar.uploadError'));
    }
  };

  const handleRemoveAvatar = async () => {
    try {
      clearSignedUrlCache();
      await setAvatar(null, 'initials');
      toast.success(t('avatar.removeSuccess'));
    } catch (err) {
      console.error('Error removing avatar:', err);
      toast.error(t('avatar.uploadError'));
    }
  };

  const handleClosePicker = () => {
    setSelectedDeckId(null);
    setShowTarotPicker(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-background"
    >
      <PageHeader title={t('avatar.title')} onBack={onBack} />

      <div className="p-4 space-y-6">
        {/* Current Avatar Display */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-sm text-muted-foreground">{t('avatar.currentAvatar')}</p>
          <Avatar className="h-32 w-32 border-4 border-primary/20">
            {avatarSignedUrl ? (
              <AvatarImage src={avatarSignedUrl} alt="Avatar" />
            ) : null}
            <AvatarFallback className="text-3xl bg-primary/10 text-primary">
              {getInitials()}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          
          <Button
            variant="outline"
            className="w-full justify-start gap-3"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Upload className="h-5 w-5" />
            {uploading ? '...' : t('avatar.uploadPhoto')}
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start gap-3"
            onClick={() => setShowTarotPicker(true)}
          >
            <Wand2 className="h-5 w-5" />
            {t('avatar.chooseTarot')}
          </Button>

          {profile?.avatar_url && (
            <Button
              variant="outline"
              className="w-full justify-start gap-3 text-destructive hover:text-destructive"
              onClick={handleRemoveAvatar}
            >
              <X className="h-5 w-5" />
              {t('avatar.removeAvatar')}
            </Button>
          )}
        </div>
      </div>

      {/* Tarot Card Picker Dialog */}
      <Dialog open={showTarotPicker} onOpenChange={handleClosePicker}>
        <DialogContent className="max-w-md max-h-[85vh]">
          {!selectedDeckId ? (
            // Stage 1: Deck Selection
            <>
              <DialogHeader>
                <DialogTitle>{t('avatar.selectDeck')}</DialogTitle>
              </DialogHeader>
              <ScrollArea className="h-[65vh] pr-4">
                <div className="grid grid-cols-2 gap-4">
                  {Object.values(deckStyles).map((deck) => (
                    <button
                      key={deck.id}
                      onClick={() => setSelectedDeckId(deck.id)}
                      className="p-3 rounded-lg border-2 border-transparent hover:border-primary 
                                 transition-all bg-card flex flex-col items-center gap-2 text-left"
                    >
                      {/* Card back preview */}
                      <div 
                        className="w-16 h-24 rounded-lg flex items-center justify-center shadow-md"
                        style={{ 
                          background: getCardBackPattern(deck),
                          border: `2px solid hsl(${deck.backSecondaryColor} / 0.4)`
                        }}
                      >
                        <span 
                          className="text-2xl drop-shadow-lg" 
                          style={{ color: `hsl(${deck.backSecondaryColor})` }}
                        >
                          {deck.backSymbol}
                        </span>
                      </div>
                      
                      {/* Deck name */}
                      <span className="text-sm font-medium text-center">{deck.name}</span>
                      <span className="text-xs text-muted-foreground text-center line-clamp-2">
                        {deck.aesthetic}
                      </span>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </>
          ) : (
            // Stage 2: Card Selection from chosen deck
            <>
              <DialogHeader className="space-y-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setSelectedDeckId(null)}
                  className="w-fit -ml-2"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  {t('avatar.backToDecks')}
                </Button>
                <DialogTitle>{deckStyles[selectedDeckId].name}</DialogTitle>
              </DialogHeader>
              
              <Tabs defaultValue="major" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-2">
                  <TabsTrigger value="major">{t('avatar.majorArcana')}</TabsTrigger>
                  <TabsTrigger value="minor">{t('avatar.minorArcana')}</TabsTrigger>
                </TabsList>
                
                <TabsContent value="major">
                  <ScrollArea className="h-[50vh] pr-4">
                    <div className="grid grid-cols-3 gap-3">
                      {majorArcana.map(card => (
                        <button
                          key={card.id}
                          onClick={() => handleTarotCardSelect(card.id)}
                          className="flex flex-col items-center gap-1 p-2 rounded-lg 
                                     hover:bg-accent transition-colors"
                        >
                        <TarotCard 
                          card={card}
                          size="sm"
                          deckStyleId={selectedDeckId}
                          isRevealed={true}
                          showGeneratedImage={true}
                        />
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
                
                <TabsContent value="minor">
                  <ScrollArea className="h-[50vh] pr-4">
                    <div className="grid grid-cols-3 gap-3">
                      {allTarotCards.filter(c => c.arcana === 'Minor').map(card => (
                        <button
                          key={card.id}
                          onClick={() => handleTarotCardSelect(card.id)}
                          className="flex flex-col items-center gap-1 p-2 rounded-lg 
                                     hover:bg-accent transition-colors"
                        >
                        <TarotCard 
                          card={card}
                          size="sm"
                          deckStyleId={selectedDeckId}
                          isRevealed={true}
                          showGeneratedImage={true}
                        />
                        </button>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}

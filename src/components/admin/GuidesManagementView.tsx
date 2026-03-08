import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  ChevronRight,
  Save,
  Plus,
  Trash2,
  RefreshCw,
  Import,
  Eye,
  EyeOff
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCustomGuides, CustomGuide } from '@/hooks/useCustomGuides';
import { guides as systemGuides } from '@/data/guides';
import { useLanguage } from '@/contexts/LanguageContext';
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

interface GuidesManagementViewProps {
  onBack: () => void;
}

export function GuidesManagementView({ onBack }: GuidesManagementViewProps) {
  const { t } = useLanguage();
  const { 
    guides, 
    isLoading, 
    isImporting,
    fetchGuides, 
    createGuide,
    updateGuide, 
    deleteGuide,
    toggleActive,
    importSystemGuides
  } = useCustomGuides();

  const [selectedGuide, setSelectedGuide] = useState<CustomGuide | null>(null);
  const [showEditView, setShowEditView] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showCreateView, setShowCreateView] = useState(false);

  // Edit states
  const [editName, setEditName] = useState('');
  const [editFullName, setEditFullName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editStyle, setEditStyle] = useState('');
  const [editGreeting, setEditGreeting] = useState('');
  const [editSystemPrompt, setEditSystemPrompt] = useState('');
  const [editTarotDeck, setEditTarotDeck] = useState('');
  const [editAvatarUrl, setEditAvatarUrl] = useState('');
  const [editGuideId, setEditGuideId] = useState('');

  useEffect(() => {
    fetchGuides();
  }, [fetchGuides]);

  const handleEditGuide = (guide: CustomGuide) => {
    setSelectedGuide(guide);
    setEditName(guide.name);
    setEditFullName(guide.full_name || '');
    setEditDescription(guide.description || '');
    setEditStyle(guide.style || '');
    setEditGreeting(guide.greeting || '');
    setEditSystemPrompt(guide.system_prompt);
    setEditTarotDeck(guide.tarot_deck || '');
    setEditAvatarUrl(guide.avatar_image_url || '');
    setShowEditView(true);
  };

  const handleCreateGuide = () => {
    setEditGuideId('');
    setEditName('');
    setEditFullName('');
    setEditDescription('');
    setEditStyle('');
    setEditGreeting('');
    setEditSystemPrompt('');
    setEditTarotDeck('classic-golden');
    setEditAvatarUrl('');
    setShowCreateView(true);
  };

  const handleSaveGuide = async () => {
    if (!selectedGuide) return;
    
    await updateGuide({
      id: selectedGuide.id,
      name: editName,
      full_name: editFullName,
      description: editDescription,
      style: editStyle,
      greeting: editGreeting,
      system_prompt: editSystemPrompt,
      tarot_deck: editTarotDeck,
      avatar_image_url: editAvatarUrl
    });
    
    setShowEditView(false);
    setSelectedGuide(null);
  };

  const handleSaveNewGuide = async () => {
    if (!editGuideId || !editName || !editSystemPrompt) return;
    
    await createGuide({
      guide_id: editGuideId.toLowerCase().replace(/\s+/g, '_'),
      name: editName,
      full_name: editFullName || undefined,
      description: editDescription || undefined,
      style: editStyle || undefined,
      greeting: editGreeting || undefined,
      system_prompt: editSystemPrompt,
      tarot_deck: editTarotDeck || undefined,
      avatar_image_url: editAvatarUrl || undefined
    });
    
    setShowCreateView(false);
  };

  const confirmDeleteGuide = async () => {
    if (!selectedGuide) return;
    await deleteGuide(selectedGuide.id);
    setShowDeleteConfirm(false);
    setShowEditView(false);
    setSelectedGuide(null);
  };

  const handleToggleActive = async (guide: CustomGuide, e: React.MouseEvent) => {
    e.stopPropagation();
    await toggleActive(guide.id);
  };

  // Create guide view
  if (showCreateView) {
    return (
      <div className="min-h-screen pb-24">
        <PageHeader 
          title={t('admin.guides.new')} 
          onBack={() => setShowCreateView(false)} 
        />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-6">
            {/* Guide ID */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.id')}
              </label>
              <Input
                value={editGuideId}
                onChange={(e) => setEditGuideId(e.target.value)}
                placeholder={t('admin.guides.idPlaceholder')}
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Name */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.name')}
              </label>
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.fullName')}
              </label>
              <Input
                value={editFullName}
                onChange={(e) => setEditFullName(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.description')}
              </label>
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50 min-h-[80px]"
              />
            </div>

            {/* Style */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.style')}
              </label>
              <Input
                value={editStyle}
                onChange={(e) => setEditStyle(e.target.value)}
                placeholder={t('admin.guides.stylePlaceholder')}
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Greeting */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.greeting')}
              </label>
              <Textarea
                value={editGreeting}
                onChange={(e) => setEditGreeting(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50 min-h-[100px]"
              />
            </div>

            {/* System Prompt */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.systemPromptRequired')}
              </label>
              <Textarea
                value={editSystemPrompt}
                onChange={(e) => setEditSystemPrompt(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50 min-h-[200px] font-mono text-xs"
                placeholder={t('admin.guides.promptPlaceholder')}
              />
            </div>

            {/* Avatar URL */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.avatarUrlOptional')}
              </label>
              <Input
                value={editAvatarUrl}
                onChange={(e) => setEditAvatarUrl(e.target.value)}
                placeholder="https://..."
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Save button */}
            <Button
              onClick={handleSaveNewGuide}
              variant="mystical"
              className="w-full"
              disabled={!editGuideId || !editName || !editSystemPrompt}
            >
              <Plus className="w-4 h-4 mr-2" />
              {t('admin.guides.create')}
            </Button>
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Edit guide view
  if (showEditView && selectedGuide) {
    return (
      <div className="min-h-screen pb-24">
        <PageHeader 
          title={`${t('admin.guides.edit')}: ${selectedGuide.name}`} 
          onBack={() => setShowEditView(false)} 
        />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-6">
            {/* Avatar preview */}
            {selectedGuide.avatar_image_url && (
              <div className="flex justify-center">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gold/30">
                  <img 
                    src={selectedGuide.avatar_image_url} 
                    alt={selectedGuide.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* System badge */}
            {selectedGuide.is_system && (
              <div className="p-3 rounded-xl bg-cosmic/10 border border-cosmic/20 text-xs text-cosmic text-center">
                {t('admin.guides.systemBadge')}
              </div>
            )}

            {/* Name */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.name')}
              </label>
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.fullName')}
              </label>
              <Input
                value={editFullName}
                onChange={(e) => setEditFullName(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.description')}
              </label>
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50 min-h-[80px]"
              />
            </div>

            {/* Style */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.style')}
              </label>
              <Input
                value={editStyle}
                onChange={(e) => setEditStyle(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Greeting */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.greeting')}
              </label>
              <Textarea
                value={editGreeting}
                onChange={(e) => setEditGreeting(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50 min-h-[100px]"
              />
            </div>

            {/* System Prompt */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.systemPrompt')}
              </label>
              <Textarea
                value={editSystemPrompt}
                onChange={(e) => setEditSystemPrompt(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50 min-h-[200px] font-mono text-xs"
              />
            </div>

            {/* Avatar URL */}
            <div className="space-y-2">
              <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.avatarUrl')}
              </label>
              <Input
                value={editAvatarUrl}
                onChange={(e) => setEditAvatarUrl(e.target.value)}
                className="bg-card/50 border-gold/20 focus:border-gold/50"
              />
            </div>

            {/* Save button */}
            <Button
              onClick={handleSaveGuide}
              variant="mystical"
              className="w-full"
            >
              <Save className="w-4 h-4 mr-2" />
              {t('admin.guides.save')}
            </Button>

            {/* Delete button (only for non-system guides) */}
            {!selectedGuide.is_system && (
              <Button
                onClick={() => setShowDeleteConfirm(true)}
                variant="outline"
                className="w-full border-destructive/30 text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                {t('admin.guides.delete')}
              </Button>
            )}
          </div>
        </ScrollArea>

        {/* Delete confirmation */}
        <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
          <AlertDialogContent className="bg-card border-gold/20">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-destructive">{t('admin.guides.delete')}</AlertDialogTitle>
              <AlertDialogDescription>
                {t('admin.guides.confirmDelete').replace('{name}', selectedGuide?.name || '')}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-gold/20">{t('admin.guides.cancel')}</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDeleteGuide} className="bg-destructive hover:bg-destructive/90">
                {t('admin.guides.delete')}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  // Combined view: system guides + custom guides
  const hasDbGuides = guides.length > 0;
  const systemGuidesList = systemGuides;

  // Guides list view
  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.guides.title')} onBack={onBack} />
      
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="px-4 space-y-6">
          {/* Actions */}
          <div className="flex gap-2">
            <Button
              onClick={handleCreateGuide}
              variant="mystical"
              className="flex-1"
            >
              <Plus className="w-4 h-4 mr-2" />
              {t('admin.guides.new')}
            </Button>
            <Button
              onClick={importSystemGuides}
              variant="outline"
              className="border-gold/30"
              disabled={isImporting}
            >
              <Import className={cn("w-4 h-4 mr-2", isImporting && "animate-spin")} />
              {t('admin.guides.import')}
            </Button>
          </div>

          {/* Database guides */}
          {hasDbGuides && (
            <div className="space-y-3">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.guides.database')} ({guides.length})
              </h3>
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <RefreshCw className="w-6 h-6 text-gold animate-spin" />
                </div>
              ) : (
                guides.map((guide) => (
                  <motion.div
                    key={guide.id}
                    whileHover={{ x: 2 }}
                    onClick={() => handleEditGuide(guide)}
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-xl cursor-pointer',
                      'bg-card/50 border border-gold/10 hover:border-gold/30',
                      !guide.is_active && 'opacity-50',
                      'transition-all'
                    )}
                  >
                    {guide.avatar_image_url ? (
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/20">
                        <img 
                          src={guide.avatar_image_url} 
                          alt={guide.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-2xl">
                        {guide.avatar_emoji || '🔮'}
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-display text-foreground text-sm">{guide.name}</h4>
                        {guide.is_system && (
                          <span className="px-1.5 py-0.5 text-[0.625rem] bg-cosmic/20 text-cosmic rounded">
                            System
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{guide.style}</p>
                    </div>
                    <Button
                      onClick={(e) => handleToggleActive(guide, e)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      {guide.is_active ? (
                        <Eye className="w-4 h-4 text-green-500" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-muted-foreground" />
                      )}
                    </Button>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </motion.div>
                ))
              )}
            </div>
          )}

          {/* System guides (from file) */}
          {!hasDbGuides && (
            <div className="space-y-3">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                Przewodnicy systemowi (tylko odczyt)
              </h3>
              <p className="text-xs text-muted-foreground p-3 bg-card/30 rounded-xl">
                Kliknij "Import" aby przenieść przewodników systemowych do bazy i móc je edytować.
              </p>
              {systemGuidesList.map((guide) => (
                <div
                  key={guide.id}
                  className={cn(
                    'flex items-center gap-4 p-4 rounded-xl',
                    'bg-card/50 border border-gold/10'
                  )}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/20">
                    <img 
                      src={guide.avatarImage} 
                      alt={guide.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display text-foreground text-sm">{guide.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{guide.style}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

// Backward compatibility alias
export const MentorsManagementView = GuidesManagementView;

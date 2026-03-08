import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  ChevronRight,
  Users,
  BookOpen,
  Sparkles,
  Shield,
  Settings,
  Image,
  BarChart3,
  TrendingUp,
  MessageSquare,
  ThumbsUp,
  Star,
  FolderOpen,
  FileEdit,
  Flag,
  Ban,
  LayoutDashboard,
  GraduationCap,
  Calendar,
  Palette,
  Layers,
  Bug,
  Crown,
  Zap,
  Brain,
  Bot,
  Terminal,
  FileCode,
  Sliders
} from 'lucide-react';
import { guides } from '@/data/guides';
import { spreads } from '@/data/spreads';
import { getGenerationStats } from '@/hooks/useCardImage';
import { AdminItem } from '@/components/admin/AdminItem';
import { AdminSection } from '@/components/admin/AdminSection';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { UsersManagementView } from '@/components/admin/UsersManagementView';
import { GuidesManagementView } from '@/components/admin/GuidesManagementView';
import { SpreadsManagementView } from '@/components/admin/SpreadsManagementView';
import { JournalModerationView } from '@/components/admin/JournalModerationView';
import { FeedbackModerationView } from '@/components/admin/FeedbackModerationView';
import { AccessLogsView } from '@/components/admin/AccessLogsView';
import { GuideReviewsView } from '@/components/admin/GuideReviewsView';
import { MessageReportsView } from '@/components/admin/MessageReportsView';
import { BlockedUsersView } from '@/components/admin/BlockedUsersView';
import { CategoriesTagsView } from '@/components/admin/CategoriesTagsView';
import { ContentManagementView } from '@/components/admin/ContentManagementView';
import { ContentEditorView } from '@/components/admin/ContentEditorView';
import { MentorsAdminView } from '@/components/admin/MentorsAdminView';
import { BookingsManagementView } from '@/components/admin/BookingsManagementView';
import { SharedThemesView } from '@/components/admin/SharedThemesView';
import { CommunitySpreadsModerationView } from '@/components/admin/CommunitySpreadsModerationView';
import { BugReportsView } from '@/components/admin/BugReportsView';
import { AnalyticsDashboardView } from '@/components/admin/AnalyticsDashboardView';
import { CardImagesView } from '@/components/admin/CardImagesView';
import { SystemSettingsView } from '@/components/admin/SystemSettingsView';
import { PremiumFeaturesSettingsView } from '@/components/admin/PremiumFeaturesSettingsView';
import { EnergyCostsView } from '@/components/admin/EnergyCostsView';
import { AIDashboardView } from '@/components/admin/ai/AIDashboardView';
import { AIRunsExplorerView } from '@/components/admin/ai/AIRunsExplorerView';
import { AdminAIChatView } from '@/components/admin/ai/AdminAIChatView';
import { AIPromptsView } from '@/components/admin/ai/AIPromptsView';
import { AISettingsView } from '@/components/admin/ai/AISettingsView';
// =======================
// TYPES
// =======================
type SubView = 
  | 'main' | 'dashboard'
  // Users section
  | 'users' | 'blocked-users' | 'message-reports' | 'bug-reports'
  // Content section
  | 'guides' | 'spreads' | 'categories-tags' | 'content-management' | 'content-editor' | 'card-images'
  // Mentors section
  | 'mentors-admin' | 'bookings'
  // Moderation section
  | 'journal-moderation' | 'feedback-moderation' | 'guide-reviews' | 'shared-themes' | 'community-spreads-moderation'
  // Analytics section
  | 'analytics' | 'access-logs'
  // System section
  | 'settings' | 'premium-features' | 'energy-costs'
  // AI Control Room
  | 'ai-dashboard' | 'ai-runs' | 'ai-chat' | 'ai-prompts' | 'ai-settings';

interface AdminViewProps {
  onBack?: () => void;
}

// =======================
// MAIN COMPONENT
// =======================
export function AdminView({ onBack }: AdminViewProps) {
  const [subView, setSubView] = useState<SubView>('main');
  const [generationStats, setGenerationStats] = useState<{ totalGenerated: number; byDeck: Record<string, number> }>({ totalGenerated: 0, byDeck: {} });

  // CMS content state
  const [editingContent, setEditingContent] = useState<import('@/hooks/useContent').CMSContent | null>(null);

  // Load generation stats for card images badge
  useEffect(() => {
    getGenerationStats().then(setGenerationStats);
  }, []);

  const handleBack = () => {
    setSubView('main');
  };

  // =======================
  // RENDER SUB-VIEWS
  // =======================
  
  // Dashboard
  if (subView === 'dashboard') {
    return <AdminDashboard onBack={handleBack} onNavigate={(view) => setSubView(view as SubView)} />;
  }

  // Users section
  if (subView === 'users') {
    return <UsersManagementView onBack={handleBack} />;
  }

  if (subView === 'blocked-users') {
    return <BlockedUsersView onBack={handleBack} />;
  }

  if (subView === 'message-reports') {
    return <MessageReportsView onBack={handleBack} />;
  }

  if (subView === 'bug-reports') {
    return <BugReportsView onBack={handleBack} />;
  }

  // Content section
  if (subView === 'guides') {
    return <GuidesManagementView onBack={handleBack} />;
  }

  if (subView === 'spreads') {
    return <SpreadsManagementView onBack={handleBack} />;
  }

  if (subView === 'categories-tags') {
    return <CategoriesTagsView onBack={handleBack} />;
  }

  if (subView === 'content-management') {
    return (
      <ContentManagementView 
        onBack={handleBack}
        onEdit={(content) => {
          setEditingContent(content);
          setSubView('content-editor');
        }}
        onNew={() => {
          setEditingContent(null);
          setSubView('content-editor');
        }}
      />
    );
  }

  if (subView === 'content-editor') {
    return (
      <ContentEditorView 
        content={editingContent}
        onBack={() => {
          setEditingContent(null);
          setSubView('content-management');
        }}
        onSave={() => {
          setEditingContent(null);
          setSubView('content-management');
        }}
      />
    );
  }

  if (subView === 'card-images') {
    return <CardImagesView onBack={handleBack} />;
  }

  // Mentors section
  if (subView === 'mentors-admin') {
    return <MentorsAdminView onBack={handleBack} />;
  }

  if (subView === 'bookings') {
    return <BookingsManagementView onBack={handleBack} />;
  }

  // Moderation section
  if (subView === 'journal-moderation') {
    return <JournalModerationView onBack={handleBack} />;
  }

  if (subView === 'feedback-moderation') {
    return <FeedbackModerationView onBack={handleBack} />;
  }

  if (subView === 'guide-reviews') {
    return <GuideReviewsView onBack={handleBack} />;
  }

  if (subView === 'shared-themes') {
    return <SharedThemesView onBack={handleBack} />;
  }

  if (subView === 'community-spreads-moderation') {
    return <CommunitySpreadsModerationView onBack={handleBack} />;
  }

  // Analytics section
  if (subView === 'analytics') {
    return <AnalyticsDashboardView onBack={handleBack} />;
  }

  if (subView === 'access-logs') {
    return (
      <div className="flex-1">
        <PageHeader title="Logi dostępu" onBack={handleBack} />
        <div className="px-4">
          <AccessLogsView />
        </div>
      </div>
    );
  }

  // System section
  if (subView === 'settings') {
    return <SystemSettingsView onBack={handleBack} />;
  }

  if (subView === 'premium-features') {
    return <PremiumFeaturesSettingsView onBack={handleBack} />;
  }

  if (subView === 'energy-costs') {
    return (
      <div className="flex-1">
        <PageHeader title="System energii" onBack={handleBack} />
        <div className="px-4">
          <EnergyCostsView />
        </div>
      </div>
    );
  }

  // AI Control Room
  if (subView === 'ai-dashboard') return <AIDashboardView onBack={handleBack} />;
  if (subView === 'ai-runs') return <AIRunsExplorerView onBack={handleBack} />;
  if (subView === 'ai-chat') return <AdminAIChatView onBack={handleBack} />;
  if (subView === 'ai-prompts') return <AIPromptsView onBack={handleBack} />;
  if (subView === 'ai-settings') return <AISettingsView onBack={handleBack} />;

  // =======================
  // MAIN ADMIN MENU
  // =======================
  return (
    <div className="flex-1">
      <PageHeader title="Panel administracyjny" onBack={onBack} />

        <div className="px-4 space-y-4 pb-24">
          {/* Quick Dashboard Access */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSubView('dashboard')}
            className="p-4 rounded-xl bg-gradient-to-r from-gold/20 to-cosmic/20 border border-gold/20 cursor-pointer hover:border-gold/40 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <LayoutDashboard className="w-6 h-6 text-gold" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-foreground">Dashboard</h3>
                <p className="text-sm text-muted-foreground">Przegląd systemu i alerty</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
          </motion.div>

          {/* USERS Section - includes bug reports */}
          <AdminSection 
            title="Użytkownicy" 
            icon={<Users className="w-4 h-4" />}
            color="text-green-400"
          >
            <AdminItem
              icon={<Users className="w-5 h-5" />}
              title="Lista użytkowników"
              description="Przeglądaj i zarządzaj użytkownikami"
              onClick={() => setSubView('users')}
            />
            <AdminItem
              icon={<Ban className="w-5 h-5" />}
              title="Historia blokad"
              description="Zablokowane konta użytkowników"
              onClick={() => setSubView('blocked-users')}
            />
            <AdminItem
              icon={<Flag className="w-5 h-5" />}
              title="Zgłoszenia wiadomości"
              description="Moderuj zgłoszone rozmowy"
              onClick={() => setSubView('message-reports')}
            />
            <AdminItem
              icon={<Bug className="w-5 h-5" />}
              title="Zgłoszenia błędów"
              description="Problemy zgłoszone przez użytkowników"
              onClick={() => setSubView('bug-reports')}
            />
          </AdminSection>

          {/* CONTENT Section */}
          <AdminSection 
            title="Treści" 
            icon={<BookOpen className="w-4 h-4" />}
            color="text-purple-400"
          >
            <AdminItem
              icon={<Sparkles className="w-5 h-5" />}
              title="Przewodnicy AI"
              description="Edytuj przewodników i prompty"
              badge={`${guides.length}`}
              onClick={() => setSubView('guides')}
            />
            <AdminItem
              icon={<BookOpen className="w-5 h-5" />}
              title="Rozkłady kart"
              description="Zarządzaj rozkładami"
              badge={`${spreads.length}`}
              onClick={() => setSubView('spreads')}
            />
            <AdminItem
              icon={<FileEdit className="w-5 h-5" />}
              title="Artykuły CMS"
              description="Artykuły i poradniki"
              onClick={() => setSubView('content-management')}
            />
            <AdminItem
              icon={<FolderOpen className="w-5 h-5" />}
              title="Kategorie i tagi"
              description="Organizacja treści"
              onClick={() => setSubView('categories-tags')}
            />
            <AdminItem
              icon={<Image className="w-5 h-5" />}
              title="Obrazy kart"
              description="Generuj obrazy talii tarot"
              badge={`${generationStats.totalGenerated}`}
              onClick={() => setSubView('card-images')}
            />
          </AdminSection>

          {/* MENTORS Section */}
          <AdminSection 
            title="Mentorzy" 
            icon={<GraduationCap className="w-4 h-4" />}
            color="text-emerald-400"
          >
            <AdminItem
              icon={<GraduationCap className="w-5 h-5" />}
              title="Profile mentorów"
              description="Zarządzaj profilami i usługami"
              onClick={() => setSubView('mentors-admin')}
            />
            <AdminItem
              icon={<Calendar className="w-5 h-5" />}
              title="Rezerwacje"
              description="Wszystkie rezerwacje sesji"
              onClick={() => setSubView('bookings')}
            />
          </AdminSection>

          {/* MODERATION Section - without bug reports (moved to Users) */}
          <AdminSection 
            title="Moderacja" 
            icon={<Shield className="w-4 h-4" />}
            color="text-yellow-400"
          >
            <AdminItem
              icon={<MessageSquare className="w-5 h-5" />}
              title="Dzienniki użytkowników"
              description="Przeglądaj wpisy dziennika"
              onClick={() => setSubView('journal-moderation')}
            />
            <AdminItem
              icon={<ThumbsUp className="w-5 h-5" />}
              title="Feedback AI"
              description="Oceny interpretacji"
              onClick={() => setSubView('feedback-moderation')}
            />
            <AdminItem
              icon={<Star className="w-5 h-5" />}
              title="Recenzje przewodników"
              description="Moderuj oceny przewodników"
              onClick={() => setSubView('guide-reviews')}
            />
            <AdminItem
              icon={<Palette className="w-5 h-5" />}
              title="Motywy społeczności"
              description="Moderuj udostępnione motywy"
              onClick={() => setSubView('shared-themes')}
            />
            <AdminItem
              icon={<Layers className="w-5 h-5" />}
              title="Rozkłady społeczności"
              description="Zatwierdzaj i odrzucaj rozkłady"
              onClick={() => setSubView('community-spreads-moderation')}
            />
          </AdminSection>

          {/* ANALYTICS Section - NEW consolidated section */}
          <AdminSection 
            title="Analityka" 
            icon={<BarChart3 className="w-4 h-4" />}
            color="text-blue-400"
          >
            <AdminItem
              icon={<TrendingUp className="w-5 h-5" />}
              title="Dashboard analityczny"
              description="Wszystkie statystyki w jednym miejscu"
              onClick={() => setSubView('analytics')}
            />
            <AdminItem
              icon={<Shield className="w-5 h-5" />}
              title="Logi dostępu"
              description="Audyt działań administratorów"
              onClick={() => setSubView('access-logs')}
            />
          </AdminSection>

          {/* SYSTEM Section - simplified */}
          <AdminSection 
            title="System" 
            icon={<Settings className="w-4 h-4" />}
            color="text-gray-400"
          >
            <AdminItem
              icon={<Settings className="w-5 h-5" />}
              title="Ustawienia"
              description="Konfiguracja systemu"
              onClick={() => setSubView('settings')}
            />
            <AdminItem
              icon={<Crown className="w-5 h-5" />}
              title="Funkcje Premium"
              description="Zarządzaj funkcjami i limitami"
              onClick={() => setSubView('premium-features')}
            />
            <AdminItem
              icon={<Zap className="w-5 h-5" />}
              title="System energii"
              description="Koszty funkcji i pakiety doładowań"
              onClick={() => setSubView('energy-costs')}
            />
          </AdminSection>

          {/* AI CONTROL ROOM Section */}
          <AdminSection 
            title="AI Control Room" 
            icon={<Brain className="w-4 h-4" />}
            color="text-cosmic"
          >
            <AdminItem
              icon={<TrendingUp className="w-5 h-5" />}
              title="AI Overview"
              description="KPI, wykresy, statystyki AI"
              onClick={() => setSubView('ai-dashboard')}
            />
            <AdminItem
              icon={<Bot className="w-5 h-5" />}
              title="Runs Explorer"
              description="Pipeline AI — przeglądaj runy"
              onClick={() => setSubView('ai-runs')}
            />
            <AdminItem
              icon={<Terminal className="w-5 h-5" />}
              title="Admin Chat"
              description="Zeus · Hestia · Themis · Mnemosyne"
              onClick={() => setSubView('ai-chat')}
            />
            <AdminItem
              icon={<FileCode className="w-5 h-5" />}
              title="Prompt Registry"
              description="Wersjonowanie promptów AI"
              onClick={() => setSubView('ai-prompts')}
            />
            <AdminItem
              icon={<Sliders className="w-5 h-5" />}
              title="AI Settings"
              description="Konfiguracja systemu AI"
              onClick={() => setSubView('ai-settings')}
            />
          </AdminSection>
        </div>
    </div>
  );
}

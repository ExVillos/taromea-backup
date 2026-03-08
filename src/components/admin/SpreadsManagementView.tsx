import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/PageHeader';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Save,
  Plus,
  Trash2,
  RefreshCw,
  Eye,
  EyeOff,
  Download,
  Upload,
  Copy,
  FileJson,
  CheckSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCustomSpreads, CustomSpread, SpreadPosition, CustomField, PositionTranslations } from '@/hooks/useCustomSpreads';
import { spreadCategories } from '@/data/spreads';
import { useAITranslation } from '@/hooks/useAITranslation';
import { useLanguage, Language } from '@/contexts/LanguageContext';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DescriptionEditor, DescriptionTranslations } from './DescriptionEditor';
import { CustomFieldsEditor } from './CustomFieldsEditor';
import { SpreadPreviewModal } from './SpreadPreviewModal';
import { SpreadTemplatesView } from './SpreadTemplatesView';
import { PositionEditor } from './PositionEditor';
import { SpreadFullTranslateButton, TranslationResult } from './SpreadFullTranslateButton';
import { SpreadNameTranslationsEditor, NameTranslations } from './SpreadNameTranslationsEditor';
import { BulkTranslateAllSpreadsButton } from './BulkTranslateAllSpreadsButton';

interface SpreadsManagementViewProps {
  onBack: () => void;
}

const emptyDescriptions: DescriptionTranslations = {
  pl: '', en: '', de: '', nl: '', ru: '', uk: '', pt: '', it: '', es: '', fr: '', sv: '', no: ''
};

export function SpreadsManagementView({ onBack }: SpreadsManagementViewProps) {
  const { 
    spreads, 
    isLoading, 
    fetchSpreads, 
    createSpread,
    updateSpread, 
    deleteSpread,
    toggleActive,
    moveSpread,
    importSystemSpreads,
    refreshSystemSpreads,
    duplicateSpread,
    exportSpreadsToJSON,
    importSpreadsFromJSON,
    bulkToggleActive,
    bulkDelete,
    toggleTemplate,
    createFromTemplate
  } = useCustomSpreads();
  
  const { translatePositions, isTranslating: isTranslatingPositions } = useAITranslation();
  const { t } = useLanguage();

  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedSpread, setSelectedSpread] = useState<CustomSpread | null>(null);
  const [showEditView, setShowEditView] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showCreateView, setShowCreateView] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showRefreshConfirm, setShowRefreshConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState<'basic' | 'descriptions' | 'fields'>('basic');
  
  // Preview modal
  const [previewSpread, setPreviewSpread] = useState<CustomSpread | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  
  // Bulk selection
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showBulkMode, setShowBulkMode] = useState(false);
  const [showBulkDeleteConfirm, setShowBulkDeleteConfirm] = useState(false);
  const [showTemplatesView, setShowTemplatesView] = useState(false);
  const [templateForCreate, setTemplateForCreate] = useState<CustomSpread | null>(null);
  const [showCreateFromTemplate, setShowCreateFromTemplate] = useState(false);

  // Empty name translations
  const emptyNames: NameTranslations = {
    pl: '', en: '', de: '', nl: '', ru: '', uk: '', pt: '', it: '', es: '', fr: '', sv: '', no: ''
  };

  // Edit states
  const [editSpreadId, setEditSpreadId] = useState('');
  const [editName, setEditName] = useState('');
  const [editNameTranslations, setEditNameTranslations] = useState<NameTranslations>(emptyNames);
  const [editDescriptions, setEditDescriptions] = useState<DescriptionTranslations>(emptyDescriptions);
  const [editCategoryId, setEditCategoryId] = useState('');
  const [editPositions, setEditPositions] = useState<SpreadPosition[]>([]);
  const [editCustomFields, setEditCustomFields] = useState<CustomField[]>([]);

  useEffect(() => {
    fetchSpreads();
  }, [fetchSpreads]);

  const handleEditSpread = (spread: CustomSpread) => {
    setSelectedSpread(spread);
    setEditName(spread.name);
    setEditNameTranslations({
      pl: spread.name || '',
      en: spread.name_en || '',
      de: spread.name_de || '',
      nl: spread.name_nl || '',
      ru: spread.name_ru || '',
      uk: spread.name_uk || '',
      pt: spread.name_pt || '',
      it: spread.name_it || '',
      es: spread.name_es || '',
      fr: spread.name_fr || '',
      sv: spread.name_sv || '',
      no: spread.name_no || '',
    });
    setEditDescriptions({
      pl: spread.description || '',
      en: spread.description_en || '',
      de: spread.description_de || '',
      nl: spread.description_nl || '',
      ru: spread.description_ru || '',
      uk: spread.description_uk || '',
      pt: spread.description_pt || '',
      it: spread.description_it || '',
      es: spread.description_es || '',
      fr: spread.description_fr || '',
      sv: spread.description_sv || '',
      no: spread.description_no || '',
    });
    setEditCategoryId(spread.category_id);
    setEditPositions([...spread.positions]);
    setEditCustomFields([...(spread.custom_fields || [])]);
    setActiveTab('basic');
    setShowEditView(true);
  };

  const handleCreateSpread = () => {
    setEditSpreadId('');
    setEditName('');
    setEditNameTranslations(emptyNames);
    setEditDescriptions(emptyDescriptions);
    setEditCategoryId(spreadCategories[0]?.id || '');
    setEditPositions([
      { index: 1, title: 'Pozycja 1', description: 'Opis pozycji 1' },
      { index: 2, title: 'Pozycja 2', description: 'Opis pozycji 2' },
      { index: 3, title: 'Pozycja 3', description: 'Opis pozycji 3' }
    ]);
    setEditCustomFields([]);
    setActiveTab('basic');
    setShowCreateView(true);
  };


  const handleTranslatePositionsAI = async () => {
    if (editPositions.length === 0) return;
    
    const result = await translatePositions({
      positions: editPositions.map(p => ({
        index: p.index,
        title: p.title,
        description: p.description
      })),
      sourceLanguage: 'pl'
    });

    if (result?.positions) {
      setEditPositions(prev => prev.map((pos, i) => {
        const newTitles: PositionTranslations = { pl: pos.title };
        const newDescriptions: PositionTranslations = { pl: pos.description };

        // Add translations from each language
        for (const [lang, posArray] of Object.entries(result.positions)) {
          if (lang === 'pl') continue;
          const translatedPos = posArray[i];
          if (translatedPos) {
            newTitles[lang as Language] = translatedPos.title;
            newDescriptions[lang as Language] = translatedPos.description;
          }
        }

        return {
          ...pos,
          titles: { ...pos.titles, ...newTitles },
          descriptions: { ...pos.descriptions, ...newDescriptions }
        };
      }));
    }
  };


  const handleSaveSpread = async () => {
    if (!selectedSpread) return;
    
    await updateSpread(selectedSpread.id, {
      name: editNameTranslations.pl || editName,
      name_en: editNameTranslations.en || undefined,
      name_de: editNameTranslations.de || undefined,
      name_nl: editNameTranslations.nl || undefined,
      name_ru: editNameTranslations.ru || undefined,
      name_uk: editNameTranslations.uk || undefined,
      name_pt: editNameTranslations.pt || undefined,
      name_it: editNameTranslations.it || undefined,
      name_es: editNameTranslations.es || undefined,
      name_fr: editNameTranslations.fr || undefined,
      name_sv: editNameTranslations.sv || undefined,
      name_no: editNameTranslations.no || undefined,
      description: editDescriptions.pl || undefined,
      description_en: editDescriptions.en || undefined,
      description_de: editDescriptions.de || undefined,
      description_nl: editDescriptions.nl || undefined,
      description_ru: editDescriptions.ru || undefined,
      description_uk: editDescriptions.uk || undefined,
      description_pt: editDescriptions.pt || undefined,
      description_it: editDescriptions.it || undefined,
      description_es: editDescriptions.es || undefined,
      description_fr: editDescriptions.fr || undefined,
      description_sv: editDescriptions.sv || undefined,
      description_no: editDescriptions.no || undefined,
      category_id: editCategoryId,
      card_count: editPositions.length,
      positions: editPositions,
      custom_fields: editCustomFields
    });
    
    setShowEditView(false);
    setSelectedSpread(null);
  };

  const handleSaveNewSpread = async () => {
    if (!editSpreadId || !editNameTranslations.pl || !editCategoryId) return;
    
    await createSpread({
      spread_id: editSpreadId.toLowerCase().replace(/\s+/g, '_'),
      name: editNameTranslations.pl,
      name_en: editNameTranslations.en || undefined,
      name_de: editNameTranslations.de || undefined,
      name_nl: editNameTranslations.nl || undefined,
      name_ru: editNameTranslations.ru || undefined,
      name_uk: editNameTranslations.uk || undefined,
      name_pt: editNameTranslations.pt || undefined,
      name_it: editNameTranslations.it || undefined,
      name_es: editNameTranslations.es || undefined,
      name_fr: editNameTranslations.fr || undefined,
      name_sv: editNameTranslations.sv || undefined,
      name_no: editNameTranslations.no || undefined,
      description: editDescriptions.pl || undefined,
      description_en: editDescriptions.en || undefined,
      description_de: editDescriptions.de || undefined,
      description_nl: editDescriptions.nl || undefined,
      description_ru: editDescriptions.ru || undefined,
      description_uk: editDescriptions.uk || undefined,
      description_pt: editDescriptions.pt || undefined,
      description_it: editDescriptions.it || undefined,
      description_es: editDescriptions.es || undefined,
      description_fr: editDescriptions.fr || undefined,
      description_sv: editDescriptions.sv || undefined,
      description_no: editDescriptions.no || undefined,
      category_id: editCategoryId,
      card_count: editPositions.length,
      positions: editPositions,
      custom_fields: editCustomFields
    });
    
    setShowCreateView(false);
  };

  const confirmDeleteSpread = async () => {
    if (!selectedSpread) return;
    await deleteSpread(selectedSpread.id);
    setShowDeleteConfirm(false);
    setShowEditView(false);
    setSelectedSpread(null);
  };

  const handleToggleActive = async (spread: CustomSpread, e: React.MouseEvent) => {
    e.stopPropagation();
    await toggleActive(spread.id, !spread.is_active);
  };

  const handleMoveSpread = async (spread: CustomSpread, direction: 'up' | 'down', e: React.MouseEvent) => {
    e.stopPropagation();
    await moveSpread(spread, direction);
  };

  const handleImportSystemSpreads = async () => {
    setIsImporting(true);
    await importSystemSpreads();
    setIsImporting(false);
  };

  const handleRefreshSystemSpreads = async () => {
    setShowRefreshConfirm(false);
    setIsRefreshing(true);
    await refreshSystemSpreads();
    setIsRefreshing(false);
  };

  const handleDuplicateSpread = async (spread: CustomSpread, e: React.MouseEvent) => {
    e.stopPropagation();
    await duplicateSpread(spread);
  };

  const handlePreviewSpread = (spread: CustomSpread, e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviewSpread(spread);
    setShowPreviewModal(true);
  };

  const handleToggleTemplate = async (spread: CustomSpread, e: React.MouseEvent) => {
    e.stopPropagation();
    await toggleTemplate(spread.id, !spread.is_template);
  };

  const handleUseAsTemplate = (spread: CustomSpread, e: React.MouseEvent) => {
    e.stopPropagation();
    setTemplateForCreate(spread);
    setShowCreateFromTemplate(true);
  };

  // Export functions
  const handleExportAll = () => {
    const json = exportSpreadsToJSON();
    downloadJSON(json, 'all_spreads.json');
  };

  const handleExportSelected = () => {
    if (selectedIds.size === 0) return;
    const json = exportSpreadsToJSON(Array.from(selectedIds));
    downloadJSON(json, 'selected_spreads.json');
  };

  const handleExportSingle = (spread: CustomSpread, e: React.MouseEvent) => {
    e.stopPropagation();
    const json = exportSpreadsToJSON([spread.id]);
    downloadJSON(json, `spread_${spread.spread_id}.json`);
  };

  const downloadJSON = (json: string, filename: string) => {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Import from file
  const handleImportFromFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      await importSpreadsFromJSON(text);
      await fetchSpreads();
    } catch (err) {
      console.error('Error reading file:', err);
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Bulk selection handlers
  const handleToggleSelection = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedIds.size === spreads.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(spreads.map(s => s.id)));
    }
  };

  const handleBulkActivate = async () => {
    await bulkToggleActive(Array.from(selectedIds), true);
    setSelectedIds(new Set());
  };

  const handleBulkDeactivate = async () => {
    await bulkToggleActive(Array.from(selectedIds), false);
    setSelectedIds(new Set());
  };

  const handleBulkDelete = async () => {
    await bulkDelete(Array.from(selectedIds));
    setSelectedIds(new Set());
    setShowBulkDeleteConfirm(false);
  };

  // Get spreads for a category sorted by display_order
  const getCategorySpreads = (categoryId: string) => {
    return spreads
      .filter(s => s.category_id === categoryId)
      .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
  };


  // Templates view
  if (showTemplatesView) {
    return (
      <SpreadTemplatesView 
        onBack={() => setShowTemplatesView(false)}
        onEditSpread={(spread) => {
          setShowTemplatesView(false);
          handleEditSpread(spread);
        }}
      />
    );
  }

  // Create spread view
  if (showCreateView) {
    const handleCreateFullTranslationComplete = (result: TranslationResult) => {
      if (result.nameEn) {
        setEditNameTranslations(prev => ({ ...prev, en: result.nameEn || '' }));
      }
      setEditDescriptions(result.descriptions);
      setEditPositions(result.positions);
      setEditCustomFields(result.customFields);
    };

    return (
      <div className="min-h-screen pb-24">
        <PageHeader
          title={t('admin.spreads.newSpread')} 
          onBack={() => setShowCreateView(false)} 
        />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-4">
            {/* Full translate button */}
            {editName.trim() && (
              <div className="p-4 rounded-xl bg-gradient-to-r from-gold/5 to-cosmic/5 border border-gold/20">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h4 className="text-sm font-medium text-gold">{t('admin.spreads.autoTranslate') || 'Automatyczne tłumaczenie'}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t('admin.spreads.autoTranslateDesc') || 'Przetłumacz wszystkie elementy na 12 języków'}
                    </p>
                  </div>
                  <SpreadFullTranslateButton
                    spreadName={editName}
                    descriptions={editDescriptions}
                    positions={editPositions}
                    customFields={editCustomFields}
                    onTranslationComplete={handleCreateFullTranslationComplete}
                  />
                </div>
              </div>
            )}

            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
              <TabsList className="grid w-full grid-cols-3 bg-card/50">
                <TabsTrigger value="basic" className="text-xs">{t('admin.spreads.basicTab')}</TabsTrigger>
                <TabsTrigger value="descriptions" className="text-xs">{t('admin.spreads.descriptionsTab')}</TabsTrigger>
                <TabsTrigger value="fields" className="text-xs">{t('admin.spreads.fieldsTab')}</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-6 mt-4">
                {/* Spread ID */}
                <div className="space-y-2">
                  <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                    {t('admin.spreads.spreadId')}
                  </label>
                  <Input
                    value={editSpreadId}
                    onChange={(e) => setEditSpreadId(e.target.value)}
                    placeholder={t('admin.spreads.spreadIdPlaceholder')}
                    className="bg-card/50 border-gold/20 focus:border-gold/50"
                  />
                </div>

                {/* Name translations */}
                <SpreadNameTranslationsEditor
                  names={editNameTranslations}
                  onChange={setEditNameTranslations}
                />

                {/* Category */}
                <div className="space-y-2">
                  <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                    {t('admin.spreads.category')}
                  </label>
                  <Select value={editCategoryId} onValueChange={setEditCategoryId}>
                    <SelectTrigger className="bg-card/50 border-gold/20">
                      <SelectValue placeholder={t('admin.spreads.selectCategory')} />
                    </SelectTrigger>
                    <SelectContent>
                      {spreadCategories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.icon} {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Positions */}
                <PositionEditor
                  positions={editPositions}
                  onPositionsChange={setEditPositions}
                  onTranslateAI={handleTranslatePositionsAI}
                  isTranslating={isTranslatingPositions}
                />
              </TabsContent>

              <TabsContent value="descriptions" className="mt-4">
                <DescriptionEditor
                  descriptions={editDescriptions}
                  onChange={setEditDescriptions}
                  spreadName={editNameTranslations.pl || editName}
                  onNameTranslated={(name) => setEditNameTranslations(prev => ({ ...prev, en: name }))}
                />
              </TabsContent>

              <TabsContent value="fields" className="mt-4">
                <CustomFieldsEditor
                  fields={editCustomFields}
                  onChange={setEditCustomFields}
                />
              </TabsContent>
            </Tabs>

            {/* Save button */}
            <Button
              onClick={handleSaveNewSpread}
              variant="mystical"
              className="w-full"
              disabled={!editSpreadId || !editName || !editCategoryId}
            >
              <Plus className="w-4 h-4 mr-2" />
              {t('admin.common.save')}
            </Button>
          </div>
        </ScrollArea>
      </div>
    );
  }

  // Edit spread view
  if (showEditView && selectedSpread) {
    const handleFullTranslationComplete = (result: TranslationResult) => {
      if (result.nameEn) {
        setEditNameTranslations(prev => ({ ...prev, en: result.nameEn || '' }));
      }
      setEditDescriptions(result.descriptions);
      setEditPositions(result.positions);
      setEditCustomFields(result.customFields);
    };

    return (
      <div className="min-h-screen pb-24">
        <PageHeader 
          title={`${t('admin.spreads.editSpread')}: ${selectedSpread.name}`} 
          onBack={() => setShowEditView(false)} 
        />
        
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="px-4 space-y-4">
            {/* System badge */}
            {selectedSpread.is_system && (
              <div className="p-3 rounded-xl bg-cosmic/10 border border-cosmic/30 text-center">
                <span className="text-xs text-cosmic">{t('admin.spreads.systemSpread')}</span>
              </div>
            )}

            {/* Full translate button */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-gold/5 to-cosmic/5 border border-gold/20">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h4 className="text-sm font-medium text-gold">{t('admin.spreads.autoTranslate') || 'Automatyczne tłumaczenie'}</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t('admin.spreads.autoTranslateDesc') || 'Przetłumacz wszystkie elementy na 12 języków'}
                  </p>
                </div>
                <SpreadFullTranslateButton
                  spreadName={editName}
                  descriptions={editDescriptions}
                  positions={editPositions}
                  customFields={editCustomFields}
                  onTranslationComplete={handleFullTranslationComplete}
                />
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
              <TabsList className="grid w-full grid-cols-3 bg-card/50">
                <TabsTrigger value="basic" className="text-xs">{t('admin.spreads.basicTab')}</TabsTrigger>
                <TabsTrigger value="descriptions" className="text-xs">{t('admin.spreads.descriptionsTab')}</TabsTrigger>
                <TabsTrigger value="fields" className="text-xs">{t('admin.spreads.fieldsTab')}</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-6 mt-4">
                {/* Name translations */}
                <SpreadNameTranslationsEditor
                  names={editNameTranslations}
                  onChange={setEditNameTranslations}
                />

                {/* Category */}
                <div className="space-y-2">
                  <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                    {t('admin.spreads.category')}
                  </label>
                  <Select value={editCategoryId} onValueChange={setEditCategoryId}>
                    <SelectTrigger className="bg-card/50 border-gold/20">
                      <SelectValue placeholder={t('admin.spreads.selectCategory')} />
                    </SelectTrigger>
                    <SelectContent>
                      {spreadCategories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.icon} {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Card count */}
                <div className="p-4 rounded-xl bg-card/50 border border-gold/10">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t('admin.spreads.cards')}:</span>
                    <span className="text-gold font-display">{editPositions.length}</span>
                  </div>
                </div>

                {/* Positions */}
                <PositionEditor
                  positions={editPositions}
                  onPositionsChange={setEditPositions}
                  onTranslateAI={handleTranslatePositionsAI}
                  isTranslating={isTranslatingPositions}
                />
              </TabsContent>

              <TabsContent value="descriptions" className="mt-4">
                <DescriptionEditor
                  descriptions={editDescriptions}
                  onChange={setEditDescriptions}
                  spreadName={editNameTranslations.pl || editName}
                  onNameTranslated={(name) => setEditNameTranslations(prev => ({ ...prev, en: name }))}
                />
              </TabsContent>

              <TabsContent value="fields" className="mt-4">
                <CustomFieldsEditor
                  fields={editCustomFields}
                  onChange={setEditCustomFields}
                />
              </TabsContent>
            </Tabs>

            {/* Save button */}
            <Button
              onClick={handleSaveSpread}
              variant="mystical"
              className="w-full"
            >
              <Save className="w-4 h-4 mr-2" />
              {t('admin.common.save')}
            </Button>

            {/* Delete button */}
            <Button
              onClick={() => setShowDeleteConfirm(true)}
              variant="outline"
              className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              {t('admin.common.delete')}
            </Button>
          </div>
        </ScrollArea>

        {/* Delete confirmation */}
        <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
          <AlertDialogContent className="bg-card border-gold/20">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-red-400">{t('admin.spreads.deleteConfirm')}</AlertDialogTitle>
              <AlertDialogDescription>
                {t('admin.spreads.deleteWarning')} "{selectedSpread?.name}"
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-gold/20">{t('admin.common.cancel')}</AlertDialogCancel>
              <AlertDialogAction onClick={confirmDeleteSpread} className="bg-red-500 hover:bg-red-600">
                {t('admin.common.delete')}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  // Spreads list view
  const hasDbSpreads = spreads.length > 0;

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('admin.spreads.title')} onBack={onBack} />
      
      {/* Hidden file input for import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
      
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="px-4 space-y-6">
          {/* Actions */}
          <div className="space-y-2">
            <Button
              onClick={handleCreateSpread}
              variant="mystical"
              className="w-full"
            >
              <Plus className="w-4 h-4 mr-2" />
              {t('admin.spreads.newSpread')}
            </Button>
            
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={handleImportSystemSpreads}
                variant="outline"
                className="border-gold/20 text-sm"
                disabled={isImporting || isLoading}
              >
                {isImporting ? (
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Download className="w-4 h-4 mr-2" />
                )}
                {t('admin.spreads.importSystem')}
              </Button>
              
              <Button
                onClick={() => setShowRefreshConfirm(true)}
                variant="outline"
                className="border-gold/20 text-sm"
                disabled={isRefreshing || isLoading}
              >
                {isRefreshing ? (
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4 mr-2" />
                )}
                {t('admin.analytics.refresh')}
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={handleImportFromFile}
                variant="outline"
                className="border-gold/20 text-sm"
                disabled={isLoading}
              >
                <Upload className="w-4 h-4 mr-2" />
                {t('admin.spreads.importFile')}
              </Button>
              
              <Button
                onClick={handleExportAll}
                variant="outline"
                className="border-gold/20 text-sm"
                disabled={spreads.length === 0}
              >
                <FileJson className="w-4 h-4 mr-2" />
                {t('admin.spreads.exportAll')}
              </Button>
            </div>
            
            <Button
              onClick={() => setShowBulkMode(!showBulkMode)}
              variant={showBulkMode ? "secondary" : "outline"}
              className={cn("w-full text-sm", !showBulkMode && "border-gold/20")}
            >
              <CheckSquare className="w-4 h-4 mr-2" />
              {showBulkMode ? t('admin.common.cancel') : t('admin.spreads.bulkMode')}
            </Button>

            {/* Bulk translate all spreads */}
            <BulkTranslateAllSpreadsButton
              spreads={spreads}
              onTranslationComplete={fetchSpreads}
              disabled={isLoading || spreads.length === 0}
            />
          </div>

          {/* Bulk actions toolbar */}
          {showBulkMode && selectedIds.size > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-cosmic/10 border border-cosmic/30 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-cosmic">
                  {t('admin.spreads.bulkMode')}: {selectedIds.size}
                </span>
                <Button
                  onClick={handleSelectAll}
                  variant="ghost"
                  size="sm"
                  className="text-xs text-cosmic hover:bg-cosmic/10"
                >
                  {selectedIds.size === spreads.length ? t('admin.common.cancel') : t('admin.spreads.selectAll')}
                </Button>
              </div>
              
              <div className="flex gap-2 flex-wrap">
                <Button
                  onClick={handleBulkActivate}
                  variant="outline"
                  size="sm"
                  className="text-xs border-green-500/30 text-green-400 hover:bg-green-500/10"
                >
                  <Eye className="w-3 h-3 mr-1" />
                  {t('admin.spreads.bulkActivate')}
                </Button>
                <Button
                  onClick={handleBulkDeactivate}
                  variant="outline"
                  size="sm"
                  className="text-xs border-muted/50 text-muted-foreground hover:bg-muted/10"
                >
                  <EyeOff className="w-3 h-3 mr-1" />
                  {t('admin.spreads.bulkDeactivate')}
                </Button>
                <Button
                  onClick={handleExportSelected}
                  variant="outline"
                  size="sm"
                  className="text-xs border-gold/30 text-gold hover:bg-gold/10"
                >
                  <FileJson className="w-3 h-3 mr-1" />
                  {t('admin.spreads.exportSelected')}
                </Button>
                <Button
                  onClick={() => setShowBulkDeleteConfirm(true)}
                  variant="outline"
                  size="sm"
                  className="text-xs border-red-500/30 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="w-3 h-3 mr-1" />
                  {t('admin.common.delete')}
                </Button>
              </div>
            </motion.div>
          )}

          {/* Database spreads */}
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <RefreshCw className="w-6 h-6 text-gold animate-spin" />
            </div>
          ) : !hasDbSpreads ? (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-sm">{t('admin.spreads.noSpreads')}</p>
              <p className="text-xs mt-2">{t('admin.spreads.importSystem')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider">
                {t('admin.spreads.title')} ({spreads.length})
              </h3>
              
              {spreadCategories.map((category) => {
                const categorySpreads = getCategorySpreads(category.id);
                if (categorySpreads.length === 0) return null;
                
                return (
                  <div key={category.id} className="space-y-2">
                    <h4 className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>{category.icon}</span>
                      {category.name} ({categorySpreads.length})
                    </h4>
                    {categorySpreads.map((spread, idx) => (
                      <motion.div
                        key={spread.id}
                        whileHover={{ x: showBulkMode ? 0 : 2 }}
                        onClick={() => !showBulkMode && handleEditSpread(spread)}
                        className={cn(
                          'flex items-center gap-2 p-4 rounded-xl',
                          'bg-card/50 border border-gold/10 hover:border-gold/30',
                          !spread.is_active && 'opacity-50',
                          showBulkMode && selectedIds.has(spread.id) && 'border-cosmic/50 bg-cosmic/5',
                          showBulkMode ? 'cursor-default' : 'cursor-pointer',
                          'transition-all'
                        )}
                      >
                        {/* Bulk selection checkbox */}
                        {showBulkMode && (
                          <div 
                            onClick={(e) => handleToggleSelection(spread.id, e)}
                            className="cursor-pointer"
                          >
                            <Checkbox
                              checked={selectedIds.has(spread.id)}
                              className="border-gold/30 data-[state=checked]:bg-cosmic data-[state=checked]:border-cosmic"
                            />
                          </div>
                        )}

                        {/* Order controls */}
                        {!showBulkMode && (
                          <div className="flex flex-col gap-0.5">
                            <Button
                              onClick={(e) => handleMoveSpread(spread, 'up', e)}
                              variant="ghost"
                              size="sm"
                              className="h-5 w-5 p-0"
                              disabled={idx === 0}
                            >
                              <ChevronUp className="w-3 h-3 text-muted-foreground" />
                            </Button>
                            <Button
                              onClick={(e) => handleMoveSpread(spread, 'down', e)}
                              variant="ghost"
                              size="sm"
                              className="h-5 w-5 p-0"
                              disabled={idx === categorySpreads.length - 1}
                            >
                              <ChevronDown className="w-3 h-3 text-muted-foreground" />
                            </Button>
                          </div>
                        )}
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-display text-foreground text-sm">{spread.name}</h4>
                            {spread.is_system && (
                              <span className="px-1.5 py-0.5 text-[9px] bg-cosmic/20 text-cosmic rounded">
                                System
                              </span>
                            )}
                            {(spread.custom_fields?.length || 0) > 0 && (
                              <span className="px-1.5 py-0.5 text-[9px] bg-gold/20 text-gold rounded">
                                +{spread.custom_fields?.length} {t('admin.spreads.fieldsTab')}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {spread.card_count} {t('admin.spreads.cards')}
                          </p>
                        </div>

                        {/* Action buttons */}
                        {!showBulkMode && (
                          <>
                            <Button
                              onClick={(e) => handlePreviewSpread(spread, e)}
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                              title={t('admin.spreads.preview')}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              onClick={(e) => handleDuplicateSpread(spread, e)}
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                              title={t('admin.spreads.duplicate')}
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button
                              onClick={(e) => handleExportSingle(spread, e)}
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                              title={t('admin.spreads.exportAll')}
                            >
                              <FileJson className="w-4 h-4" />
                            </Button>
                            <Button
                              onClick={(e) => handleToggleActive(spread, e)}
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              title={spread.is_active ? t('admin.spreads.bulkDeactivate') : t('admin.spreads.bulkActivate')}
                            >
                              {spread.is_active ? (
                                <Eye className="w-4 h-4 text-green-500" />
                              ) : (
                                <EyeOff className="w-4 h-4 text-muted-foreground" />
                              )}
                            </Button>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                          </>
                        )}
                      </motion.div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Preview Modal */}
      <SpreadPreviewModal
        spread={previewSpread}
        open={showPreviewModal}
        onOpenChange={setShowPreviewModal}
      />

      {/* Bulk delete confirmation */}
      <AlertDialog open={showBulkDeleteConfirm} onOpenChange={setShowBulkDeleteConfirm}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-red-400">{t('admin.spreads.bulkDelete')}</AlertDialogTitle>
            <AlertDialogDescription>
              {t('admin.spreads.deleteWarning')} ({selectedIds.size})
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('admin.common.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleBulkDelete} className="bg-red-500 hover:bg-red-600">
              {t('admin.common.delete')} ({selectedIds.size})
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Sync spreads to categories confirmation */}
      <AlertDialog open={showRefreshConfirm} onOpenChange={setShowRefreshConfirm}>
        <AlertDialogContent className="bg-card border-gold/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-gold">
              {t('admin.spreads.refreshConfirm')}
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>{t('admin.spreads.refreshWarning')}</p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gold/20">{t('admin.common.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleRefreshSystemSpreads} className="bg-gold text-night hover:bg-gold-light">
              {t('admin.common.confirm')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

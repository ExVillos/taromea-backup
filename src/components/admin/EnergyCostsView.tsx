import { useState, useEffect } from 'react';
import { Zap, Save, Loader2, Plus, Trash2, Package, RefreshCw, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Collapsible, CollapsibleContent } from '@/components/ui/collapsible';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface EnergyCost {
  id: string;
  feature_key: string;
  name_pl: string;
  name_en: string;
  cost: number;
  is_active: boolean;
  description: string | null;
}

interface EnergyPack {
  id: string;
  name_pl: string;
  name_en: string;
  points: number;
  price_pln: number;
  stripe_price_id: string | null;
  is_active: boolean;
  display_order: number;
}

const featureIcons: Record<string, string> = {
  spread: '🔮',
  ai_chat: '💬',
  follow_up: '❓',
  card_of_day_ai: '🃏',
};

const getFeatureIcon = (key: string) => featureIcons[key] || '✨';

export function EnergyCostsView() {
  const { t, language } = useLanguage();
  const [costs, setCosts] = useState<EnergyCost[]>([]);
  const [packs, setPacks] = useState<EnergyPack[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [expandedCosts, setExpandedCosts] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [costsRes, packsRes] = await Promise.all([
        supabase.from('energy_costs').select('*').order('feature_key'),
        supabase.from('energy_packs').select('*').order('display_order'),
      ]);

      if (costsRes.data) setCosts(costsRes.data as EnergyCost[]);
      if (packsRes.data) setPacks(packsRes.data as EnergyPack[]);
    } catch (err) {
      console.error('Error fetching energy data:', err);
      toast.error(t('admin.energy.loadError'));
    } finally {
      setLoading(false);
    }
  };

  const handleCostChange = (id: string, field: keyof EnergyCost, value: any) => {
    setCosts(prev => prev.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const handlePackChange = (id: string, field: keyof EnergyPack, value: any) => {
    setPacks(prev => prev.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
  };

  const toggleCostExpanded = (id: string) => {
    setExpandedCosts(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const saveCosts = async () => {
    setSaving(true);
    try {
      for (const cost of costs) {
        const { error } = await supabase
          .from('energy_costs')
          .update({
            name_pl: cost.name_pl,
            name_en: cost.name_en,
            cost: cost.cost,
            is_active: cost.is_active,
          })
          .eq('id', cost.id);
        
        if (error) throw error;
      }
      toast.success(t('admin.energy.saved'));
    } catch (err) {
      console.error('Error saving costs:', err);
      toast.error(t('admin.energy.saveError'));
    } finally {
      setSaving(false);
    }
  };

  const savePacks = async () => {
    setSaving(true);
    try {
      for (const pack of packs) {
        const { error } = await supabase
          .from('energy_packs')
          .update({
            name_pl: pack.name_pl,
            name_en: pack.name_en,
            points: pack.points,
            price_pln: pack.price_pln,
            stripe_price_id: pack.stripe_price_id,
            is_active: pack.is_active,
          })
          .eq('id', pack.id);
        
        if (error) throw error;
      }
      toast.success(t('admin.energy.saved'));
    } catch (err) {
      console.error('Error saving packs:', err);
      toast.error(t('admin.energy.saveError'));
    } finally {
      setSaving(false);
    }
  };

  const addNewCost = async () => {
    const newKey = `feature_${Date.now()}`;
    const { data, error } = await supabase
      .from('energy_costs')
      .insert({
        feature_key: newKey,
        name_pl: 'Nowa funkcja',
        name_en: 'New feature',
        cost: 1,
        is_active: false,
      })
      .select()
      .single();

    if (!error && data) {
      setCosts(prev => [...prev, data as EnergyCost]);
      toast.success(t('admin.energy.featureAdded'));
    }
  };

  const deleteCost = async (id: string) => {
    const { error } = await supabase
      .from('energy_costs')
      .delete()
      .eq('id', id);

    if (!error) {
      setCosts(prev => prev.filter(c => c.id !== id));
      toast.success(t('admin.energy.featureDeleted'));
    }
  };

  const activeCostsCount = costs.filter(c => c.is_active).length;
  const activePacksCount = packs.filter(p => p.is_active).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-500" />
            {t('admin.energy.title')}
          </h2>
          <p className="text-muted-foreground mt-1">
            {t('admin.energy.description')}
          </p>
        </div>
        <Button variant="outline" onClick={fetchData} disabled={loading}>
          <RefreshCw className={cn("w-4 h-4 mr-2", loading && "animate-spin")} />
          {t('admin.energy.refresh')}
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="costs" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="costs" className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            {t('admin.energy.costsTab')}
            <Badge variant="secondary" className="ml-1">{activeCostsCount}/{costs.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="packs" className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            {t('admin.energy.packsTab')}
            <Badge variant="secondary" className="ml-1">{activePacksCount}/{packs.length}</Badge>
          </TabsTrigger>
        </TabsList>

        {/* Costs Tab */}
        <TabsContent value="costs" className="space-y-4">
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={addNewCost}>
              <Plus className="w-4 h-4 mr-1" />
              {t('admin.energy.addFeature')}
            </Button>
            <Button size="sm" onClick={saveCosts} disabled={saving}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <Save className="w-4 h-4 mr-1" />}
              {t('admin.energy.saveChanges')}
            </Button>
          </div>

          <div className="space-y-3">
            <AnimatePresence>
              {costs.map((cost, index) => (
                <motion.div
                  key={cost.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className={cn(
                    "p-4 rounded-xl border transition-all",
                    cost.is_active 
                      ? "bg-card border-primary/20" 
                      : "bg-card/50 border-border/50 opacity-70"
                  )}
                >
                  <div className="flex items-center gap-4">
                    {/* Icon */}
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0",
                      cost.is_active ? "bg-primary/10" : "bg-muted"
                    )}>
                      {getFeatureIcon(cost.feature_key)}
                    </div>
                    
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-medium">{language === 'pl' ? cost.name_pl : cost.name_en}</h4>
                        <Badge variant={cost.is_active ? "default" : "secondary"}>
                          {cost.is_active ? t('admin.energy.active') : t('admin.energy.disabled')}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground font-mono">{cost.feature_key}</p>
                    </div>

                    {/* Cost Input */}
                    <div className="text-center shrink-0">
                      <Input 
                        type="number"
                        min={0}
                        value={cost.cost}
                        onChange={e => handleCostChange(cost.id, 'cost', parseInt(e.target.value) || 0)}
                        className="w-20 text-center font-bold text-lg"
                      />
                      <span className="text-xs text-muted-foreground">{t('admin.energy.points')}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 shrink-0">
                      <Switch 
                        checked={cost.is_active}
                        onCheckedChange={checked => handleCostChange(cost.id, 'is_active', checked)}
                      />
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => toggleCostExpanded(cost.id)}
                        className="text-muted-foreground"
                      >
                        <ChevronDown className={cn(
                          "w-4 h-4 transition-transform",
                          expandedCosts.has(cost.id) && "rotate-180"
                        )} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => deleteCost(cost.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  <Collapsible open={expandedCosts.has(cost.id)}>
                    <CollapsibleContent className="pt-4 mt-4 border-t space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-muted-foreground mb-1 block">{t('admin.energy.namePl')}</label>
                          <Input 
                            value={cost.name_pl}
                            onChange={e => handleCostChange(cost.id, 'name_pl', e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted-foreground mb-1 block">{t('admin.energy.nameEn')}</label>
                          <Input 
                            value={cost.name_en}
                            onChange={e => handleCostChange(cost.id, 'name_en', e.target.value)}
                          />
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </TabsContent>

        {/* Packs Tab */}
        <TabsContent value="packs" className="space-y-4">
          <div className="flex justify-end">
            <Button size="sm" onClick={savePacks} disabled={saving}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin mr-1" /> : <Save className="w-4 h-4 mr-1" />}
              {t('admin.energy.saveChanges')}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence>
              {packs.map((pack, index) => {
                const isPopular = pack.name_pl.toLowerCase().includes('popular') || pack.points === 10;
                const isBestValue = pack.name_pl.toLowerCase().includes('najlepsz') || pack.points === 50;
                
                return (
                  <motion.div
                    key={pack.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={cn(
                      "p-4 rounded-xl border transition-all",
                      pack.is_active ? "bg-card" : "bg-card/50 opacity-70",
                      isPopular && pack.is_active && "ring-2 ring-amber-500/50 border-amber-500/30",
                      isBestValue && pack.is_active && "ring-2 ring-green-500/50 border-green-500/30"
                    )}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Package className={cn(
                          "w-5 h-5",
                          isPopular ? "text-amber-500" : isBestValue ? "text-green-500" : "text-primary"
                        )} />
                        <h4 className="font-medium">{language === 'pl' ? pack.name_pl : pack.name_en}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        {isPopular && <Badge className="bg-amber-500/20 text-amber-600 border-amber-500/30">{t('admin.energy.popular')}</Badge>}
                        {isBestValue && <Badge className="bg-green-500/20 text-green-600 border-green-500/30">{t('admin.energy.bestValue')}</Badge>}
                        <Switch 
                          checked={pack.is_active}
                          onCheckedChange={checked => handlePackChange(pack.id, 'is_active', checked)}
                        />
                      </div>
                    </div>

                    {/* Points & Price */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="text-xs text-muted-foreground mb-1 block">{t('admin.energy.pointsLabel')}</label>
                        <div className="flex items-center gap-2">
                          <Zap className="w-5 h-5 text-amber-500" />
                          <Input 
                            type="number"
                            min={1}
                            value={pack.points}
                            onChange={e => handlePackChange(pack.id, 'points', parseInt(e.target.value) || 1)}
                            className="w-24 font-bold"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground mb-1 block">{t('admin.energy.priceLabel')}</label>
                        <div className="flex items-center gap-2">
                          <Input 
                            type="number"
                            min={100}
                            value={pack.price_pln}
                            onChange={e => handlePackChange(pack.id, 'price_pln', parseInt(e.target.value) || 100)}
                            className="w-24"
                          />
                          <span className="text-lg font-bold text-primary">
                            {(pack.price_pln / 100).toFixed(2)} zł
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Names */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div>
                        <label className="text-xs text-muted-foreground mb-1 block">{t('admin.energy.namePl')}</label>
                        <Input 
                          value={pack.name_pl}
                          onChange={e => handlePackChange(pack.id, 'name_pl', e.target.value)}
                          className="text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground mb-1 block">{t('admin.energy.nameEn')}</label>
                        <Input 
                          value={pack.name_en}
                          onChange={e => handlePackChange(pack.id, 'name_en', e.target.value)}
                          className="text-sm"
                        />
                      </div>
                    </div>

                    {/* Stripe ID */}
                    <div>
                      <label className="text-xs text-muted-foreground mb-1 block">{t('admin.energy.stripePriceId')}</label>
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full shrink-0",
                          pack.stripe_price_id ? "bg-green-500" : "bg-red-500"
                        )} />
                        <Input 
                          value={pack.stripe_price_id || ''}
                          onChange={e => handlePackChange(pack.id, 'stripe_price_id', e.target.value || null)}
                          placeholder="price_..."
                          className="text-xs font-mono"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            {t('admin.energy.connectedStripe')}
            <div className="w-2 h-2 rounded-full bg-red-500 ml-4" />
            {t('admin.energy.noStripeId')}
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { Save, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface AISettingsViewProps {
  onBack: () => void;
}

interface ConfigRow {
  id: string;
  config: unknown;
  updated_at: string;
  updated_by: string | null;
}

const CONFIG_ITEMS = [
  { id: 'hestia_thresholds', label: 'Hestia Thresholds', description: 'Progi ryzyka (low/medium/high)' },
  { id: 'themis_mode', label: 'Themis Mode', description: 'Tryb polityki (standard/strict)' },
  { id: 'memory_policy', label: 'Memory Policy', description: 'Polityka pamięci (allow_inferred, max_items)' },
];

export function AISettingsView({ onBack }: AISettingsViewProps) {
  const [configs, setConfigs] = useState<Record<string, ConfigRow>>({});
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    loadConfigs();
  }, []);

  const loadConfigs = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('system_config')
      .select('*')
      .in('id', CONFIG_ITEMS.map(c => c.id));

    if (error) console.error('Config load error:', error);

    const map: Record<string, ConfigRow> = {};
    const edits: Record<string, string> = {};
    (data || []).forEach((row) => {
      const r = row as ConfigRow;
      map[r.id] = r;
      edits[r.id] = JSON.stringify(r.config, null, 2);
    });

    // Init missing configs
    CONFIG_ITEMS.forEach(c => {
      if (!map[c.id]) {
        const defaultConfig = getDefaultConfig(c.id);
        edits[c.id] = JSON.stringify(defaultConfig, null, 2);
      }
    });

    setConfigs(map);
    setEditValues(edits);
    setLoading(false);
  };

  const getDefaultConfig = (id: string): Record<string, unknown> => {
    switch (id) {
      case 'hestia_thresholds': return { low: 0.3, medium: 0.6, high: 0.9 };
      case 'themis_mode': return { mode: 'standard' };
      case 'memory_policy': return { allow_inferred: true, max_items: 50 };
      default: return {};
    }
  };

  const handleSave = async (configId: string) => {
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(editValues[configId]);
    } catch {
      toast.error('Nieprawidłowy JSON');
      return;
    }

    setSaving(configId);
    const { data: { user } } = await supabase.auth.getUser();

    if (configs[configId]) {
      // Update
      const { error } = await supabase
        .from('system_config')
        .update({ config: parsed as any, updated_at: new Date().toISOString(), updated_by: user?.id || null })
        .eq('id', configId);

      if (error) {
        toast.error('Błąd zapisu');
        setSaving(null);
        return;
      }
    } else {
      // Insert
      const { error } = await supabase
        .from('system_config')
        .insert({ id: configId, config: parsed as any, updated_by: user?.id || null });

      if (error) {
        toast.error('Błąd zapisu');
        setSaving(null);
        return;
      }
    }

    toast.success(`${configId} zapisany`);
    setSaving(null);
    loadConfigs();
  };

  return (
    <div className="flex-1">
      <PageHeader
        title="AI Settings"
        subtitle="Konfiguracja systemu AI"
        onBack={onBack}
        rightContent={
          <Button variant="ghost" size="sm" onClick={loadConfigs} className="h-8 w-8 p-0">
            <RefreshCw className="w-4 h-4" />
          </Button>
        }
      />

      <div className="px-4 space-y-4 pb-24">
        {loading ? (
          <div className="text-center text-muted-foreground py-12">Ładowanie...</div>
        ) : (
          CONFIG_ITEMS.map(item => (
            <Card key={item.id} className="p-4 bg-card/50 border-gold/10 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-display text-foreground">{item.label}</h4>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                {configs[item.id] && (
                  <Badge variant="outline" className="text-[10px]">
                    {new Date(configs[item.id].updated_at).toLocaleDateString('pl')}
                  </Badge>
                )}
              </div>

              <Textarea
                value={editValues[item.id] || '{}'}
                onChange={e => setEditValues(prev => ({ ...prev, [item.id]: e.target.value }))}
                className="font-mono text-xs min-h-[80px]"
              />

              <Button
                size="sm"
                onClick={() => handleSave(item.id)}
                disabled={saving === item.id}
                className="text-xs"
              >
                <Save className="w-3 h-3 mr-1" />
                {saving === item.id ? 'Zapisuję...' : 'Zapisz'}
              </Button>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { Plus, Check, Edit2, X } from 'lucide-react';
import { toast } from 'sonner';

interface AIPromptsViewProps {
  onBack: () => void;
}

interface PromptVersion {
  id: string;
  name: string;
  version: number;
  is_active: boolean;
  content: string;
  created_at: string;
  created_by: string | null;
}

export function AIPromptsView({ onBack }: AIPromptsViewProps) {
  const [prompts, setPrompts] = useState<PromptVersion[]>([]);
  const [loading, setLoading] = useState(true);
  const [nameFilter, setNameFilter] = useState('');
  const [editing, setEditing] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState('');
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    loadPrompts();
  }, []);

  const loadPrompts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('prompt_versions')
      .select('*')
      .order('name')
      .order('version', { ascending: false });

    if (error) console.error('Prompts load error:', error);
    setPrompts((data as PromptVersion[]) || []);
    setLoading(false);
  };

  const handleSetActive = async (prompt: PromptVersion) => {
    // Deactivate all with same name, activate selected
    await supabase.from('prompt_versions').update({ is_active: false }).eq('name', prompt.name);
    await supabase.from('prompt_versions').update({ is_active: true }).eq('id', prompt.id);
    toast.success(`${prompt.name} v${prompt.version} aktywny`);
    loadPrompts();
  };

  const handleCreateVersion = async (prompt: PromptVersion) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from('prompt_versions').insert({
      name: prompt.name,
      version: prompt.version + 1,
      content: editContent,
      is_active: false,
      created_by: user.id,
    });

    if (error) {
      toast.error('Błąd tworzenia wersji');
      return;
    }

    toast.success(`Nowa wersja v${prompt.version + 1} utworzona`);
    setEditing(null);
    setEditContent('');
    loadPrompts();
  };

  const handleCreateNew = async () => {
    if (!newName.trim() || !newContent.trim()) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from('prompt_versions').insert({
      name: newName.trim(),
      version: 1,
      content: newContent,
      is_active: true,
      created_by: user.id,
    });

    if (error) {
      toast.error('Błąd tworzenia prompta');
      return;
    }

    toast.success('Nowy prompt utworzony');
    setCreating(false);
    setNewName('');
    setNewContent('');
    loadPrompts();
  };

  const filtered = prompts.filter(p =>
    !nameFilter || p.name.toLowerCase().includes(nameFilter.toLowerCase())
  );

  // Group by name
  const grouped: Record<string, PromptVersion[]> = {};
  filtered.forEach(p => {
    if (!grouped[p.name]) grouped[p.name] = [];
    grouped[p.name].push(p);
  });

  return (
    <div className="flex-1">
      <PageHeader
        title="Prompt Registry"
        subtitle="Wersjonowanie promptów"
        onBack={onBack}
        rightContent={
          <Button variant="ghost" size="sm" onClick={() => setCreating(true)} className="h-8 w-8 p-0">
            <Plus className="w-4 h-4" />
          </Button>
        }
      />

      <div className="px-4 space-y-4 pb-24">
        <Input
          placeholder="Filtruj po nazwie..."
          value={nameFilter}
          onChange={e => setNameFilter(e.target.value)}
          className="text-sm"
        />

        {creating && (
          <Card className="p-4 bg-card/50 border-gold/20 space-y-3">
            <h4 className="text-sm font-display text-foreground">Nowy prompt</h4>
            <Input placeholder="Nazwa prompta" value={newName} onChange={e => setNewName(e.target.value)} className="text-sm" />
            <Textarea placeholder="Treść prompta..." value={newContent} onChange={e => setNewContent(e.target.value)} className="text-sm min-h-[120px] font-mono" />
            <div className="flex gap-2">
              <Button size="sm" onClick={handleCreateNew} className="text-xs">Utwórz</Button>
              <Button size="sm" variant="ghost" onClick={() => setCreating(false)} className="text-xs">Anuluj</Button>
            </div>
          </Card>
        )}

        {loading ? (
          <div className="text-center text-muted-foreground py-12">Ładowanie...</div>
        ) : Object.keys(grouped).length === 0 ? (
          <div className="text-center text-muted-foreground py-12">Brak promptów</div>
        ) : (
          Object.entries(grouped).map(([name, versions]) => (
            <Card key={name} className="p-4 bg-card/50 border-gold/10 space-y-3">
              <h4 className="text-sm font-display text-foreground">{name}</h4>
              {versions.map(v => (
                <div key={v.id} className="border-t border-border/30 pt-2 first:border-0 first:pt-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={v.is_active ? 'default' : 'outline'} className="text-[10px]">
                      v{v.version}
                    </Badge>
                    {v.is_active && <Badge className="text-[10px] bg-green-500/20 text-green-400">aktywny</Badge>}
                    <span className="text-[10px] text-muted-foreground ml-auto">{new Date(v.created_at).toLocaleDateString('pl')}</span>
                  </div>

                  {editing === v.id ? (
                    <div className="space-y-2 mt-2">
                      <Textarea
                        value={editContent}
                        onChange={e => setEditContent(e.target.value)}
                        className="text-xs min-h-[100px] font-mono"
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleCreateVersion(v)} className="text-xs h-6">Zapisz jako v{v.version + 1}</Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditing(null)} className="text-xs h-6"><X className="w-3 h-3" /></Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2 mt-1">
                      <p className="text-xs text-muted-foreground font-mono flex-1 line-clamp-3">{v.content}</p>
                      <div className="flex gap-1 shrink-0">
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => { setEditing(v.id); setEditContent(v.content); }}>
                          <Edit2 className="w-3 h-3" />
                        </Button>
                        {!v.is_active && (
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-green-400" onClick={() => handleSetActive(v)}>
                            <Check className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

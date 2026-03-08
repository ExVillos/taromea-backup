import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface ContentVersion {
  id: string;
  content_id: string;
  version_number: number;
  title: Record<string, string>;
  excerpt: Record<string, string>;
  content: Record<string, string>;
  change_summary: string | null;
  created_by: string;
  created_at: string;
}

export function useContentVersions(contentId: string | null) {
  const [versions, setVersions] = useState<ContentVersion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchVersions = useCallback(async () => {
    if (!contentId) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('cms_content_versions')
        .select('*')
        .eq('content_id', contentId)
        .order('version_number', { ascending: false });

      if (error) throw error;
      
      const parsedData = (data || []).map(item => ({
        ...item,
        title: typeof item.title === 'string' ? JSON.parse(item.title) : (item.title || {}),
        excerpt: typeof item.excerpt === 'string' ? JSON.parse(item.excerpt) : (item.excerpt || {}),
        content: typeof item.content === 'string' ? JSON.parse(item.content) : (item.content || {}),
      }));
      
      setVersions(parsedData as ContentVersion[]);
    } catch (error) {
      console.error('Error fetching versions:', error);
    } finally {
      setIsLoading(false);
    }
  }, [contentId]);

  const createVersion = async (
    title: Record<string, string>,
    excerpt: Record<string, string>,
    content: Record<string, string>,
    changeSummary?: string
  ) => {
    if (!contentId) return null;

    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error('Nie jesteś zalogowany');

      // Get the latest version number
      const { data: latestVersion } = await supabase
        .from('cms_content_versions')
        .select('version_number')
        .eq('content_id', contentId)
        .order('version_number', { ascending: false })
        .limit(1)
        .single();

      const newVersionNumber = (latestVersion?.version_number || 0) + 1;

      const { data, error } = await supabase
        .from('cms_content_versions')
        .insert({
          content_id: contentId,
          version_number: newVersionNumber,
          title,
          excerpt,
          content,
          change_summary: changeSummary || null,
          created_by: userData.user.id,
        })
        .select()
        .single();

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: `Wersja ${newVersionNumber} została zapisana`
      });
      
      await fetchVersions();
      return data;
    } catch (error) {
      console.error('Error creating version:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zapisać wersji',
        variant: 'destructive'
      });
      return null;
    }
  };

  const restoreVersion = async (versionId: string) => {
    if (!contentId) return false;

    try {
      const version = versions.find(v => v.id === versionId);
      if (!version) throw new Error('Wersja nie znaleziona');

      const { error } = await supabase
        .from('cms_content')
        .update({
          title: version.title,
          excerpt: version.excerpt,
          content: version.content,
        })
        .eq('id', contentId);

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: `Przywrócono wersję ${version.version_number}`
      });
      
      return true;
    } catch (error) {
      console.error('Error restoring version:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się przywrócić wersji',
        variant: 'destructive'
      });
      return false;
    }
  };

  const compareVersions = (version1: ContentVersion, version2: ContentVersion) => {
    const diff: {
      title: { [lang: string]: { old: string; new: string } };
      excerpt: { [lang: string]: { old: string; new: string } };
      content: { [lang: string]: { old: string; new: string } };
    } = {
      title: {},
      excerpt: {},
      content: {},
    };

    const allLangs = new Set([
      ...Object.keys(version1.title),
      ...Object.keys(version2.title),
      ...Object.keys(version1.excerpt),
      ...Object.keys(version2.excerpt),
      ...Object.keys(version1.content),
      ...Object.keys(version2.content),
    ]);

    allLangs.forEach(lang => {
      if (version1.title[lang] !== version2.title[lang]) {
        diff.title[lang] = { old: version1.title[lang] || '', new: version2.title[lang] || '' };
      }
      if (version1.excerpt[lang] !== version2.excerpt[lang]) {
        diff.excerpt[lang] = { old: version1.excerpt[lang] || '', new: version2.excerpt[lang] || '' };
      }
      if (version1.content[lang] !== version2.content[lang]) {
        diff.content[lang] = { old: version1.content[lang] || '', new: version2.content[lang] || '' };
      }
    });

    return diff;
  };

  return {
    versions,
    isLoading,
    fetchVersions,
    createVersion,
    restoreVersion,
    compareVersions
  };
}

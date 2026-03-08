import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface CMSContentAuthor {
  id: string;
  display_name: string | null;
  avatar_url?: string | null;
}

export interface CMSContent {
  id: string;
  slug: string;
  content_type: string;
  title: Record<string, string>;
  excerpt: Record<string, string>;
  content: Record<string, string>;
  featured_image: string | null;
  seo_title: Record<string, string>;
  seo_description: Record<string, string>;
  category_id: string | null;
  author_id: string | null;
  related_guide_id: string | null;
  related_spread_id: string | null;
  status: string;
  published_at: string | null;
  scheduled_for: string | null;
  view_count: number;
  created_by: string;
  created_at: string;
  updated_at: string;
  tags?: CMSTag[];
  category?: CMSCategory;
  author?: CMSContentAuthor | null;
}

export interface CMSCategory {
  id: string;
  slug: string;
  name: Record<string, string>;
  description: Record<string, string>;
  icon: string | null;
  display_order: number;
  parent_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CMSTag {
  id: string;
  slug: string;
  name: Record<string, string>;
  color: string;
  created_at: string;
}

export interface ContentFilters {
  contentType?: string;
  status?: string;
  categoryId?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

export interface PaginatedContents {
  contents: CMSContent[];
  totalCount: number;
  hasMore: boolean;
}

const DEFAULT_PAGE_SIZE = 20;

export function useContent(filters?: ContentFilters) {
  const [contents, setContents] = useState<CMSContent[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Stringify filters for stable dependency (exclude offset for initial fetch key)
  const { offset, ...filtersWithoutOffset } = filters || {};
  const filtersKey = JSON.stringify(filtersWithoutOffset);

  const fetchContents = useCallback(async (appendMode = false) => {
    if (appendMode) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
    }
    setError(null);
    
    try {
      const parsedFilters = filters || {};
      const limit = parsedFilters.limit || DEFAULT_PAGE_SIZE;
      const currentOffset = appendMode ? contents.length : (parsedFilters.offset || 0);
      
      // First get total count
      let countQuery = supabase
        .from('cms_content')
        .select('*', { count: 'exact', head: true });
      
      if (parsedFilters.contentType) {
        countQuery = countQuery.eq('content_type', parsedFilters.contentType);
      }
      if (parsedFilters.status && parsedFilters.status !== 'all') {
        countQuery = countQuery.eq('status', parsedFilters.status);
      }
      if (parsedFilters.categoryId) {
        countQuery = countQuery.eq('category_id', parsedFilters.categoryId);
      }
      if (parsedFilters.search) {
        countQuery = countQuery.or(`title->pl.ilike.%${parsedFilters.search}%,title->en.ilike.%${parsedFilters.search}%`);
      }
      
      const { count } = await countQuery;
      setTotalCount(count || 0);
      
      // Now fetch paginated data
      let query = supabase
        .from('cms_content')
        .select('*')
        .order('created_at', { ascending: false })
        .range(currentOffset, currentOffset + limit - 1);
      
      if (parsedFilters.contentType) {
        query = query.eq('content_type', parsedFilters.contentType);
      }
      if (parsedFilters.status && parsedFilters.status !== 'all') {
        query = query.eq('status', parsedFilters.status);
      }
      if (parsedFilters.categoryId) {
        query = query.eq('category_id', parsedFilters.categoryId);
      }
      if (parsedFilters.search) {
        query = query.or(`title->pl.ilike.%${parsedFilters.search}%,title->en.ilike.%${parsedFilters.search}%`);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;
      
      // Get unique author IDs
      const authorIds = [...new Set((data || []).map(item => item.created_by).filter(Boolean))];
      
      // Fetch author profiles
      let authorsMap: Record<string, CMSContentAuthor> = {};
      if (authorIds.length > 0) {
        const { data: profilesData } = await supabase
          .from('profiles')
          .select('user_id, display_name')
          .in('user_id', authorIds);
        
        if (profilesData) {
          authorsMap = profilesData.reduce((acc, profile) => {
            acc[profile.user_id] = {
              id: profile.user_id,
              display_name: profile.display_name
            };
            return acc;
          }, {} as Record<string, CMSContentAuthor>);
        }
      }
      
      // Parse JSON fields and add author info
      const parsedData = (data || []).map(item => ({
        ...item,
        title: typeof item.title === 'string' ? JSON.parse(item.title) : (item.title || {}),
        excerpt: typeof item.excerpt === 'string' ? JSON.parse(item.excerpt) : (item.excerpt || {}),
        content: typeof item.content === 'string' ? JSON.parse(item.content) : (item.content || {}),
        seo_title: typeof item.seo_title === 'string' ? JSON.parse(item.seo_title) : (item.seo_title || {}),
        seo_description: typeof item.seo_description === 'string' ? JSON.parse(item.seo_description) : (item.seo_description || {}),
        author: authorsMap[item.created_by] || null,
      })) as CMSContent[];
      
      if (appendMode) {
        setContents(prev => [...prev, ...parsedData]);
      } else {
        setContents(parsedData);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Nieznany błąd';
      // Only log network errors once, not spam
      if (!errorMessage.includes('Failed to fetch')) {
        console.error('Error fetching contents:', err);
        setError(errorMessage);
      }
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey, contents.length]);

  // Load more function for infinite scroll
  const loadMore = useCallback(() => {
    if (!isLoading && !isLoadingMore && contents.length < totalCount) {
      fetchContents(true);
    }
  }, [isLoading, isLoadingMore, contents.length, totalCount, fetchContents]);

  const hasMore = contents.length < totalCount;

  useEffect(() => {
    fetchContents();
  }, [fetchContents]);

  const createContent = async (content: Partial<CMSContent>) => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error('Nie jesteś zalogowany');

      const { data, error } = await supabase
        .from('cms_content')
        .insert([{
          slug: content.slug || '',
          content_type: content.content_type || 'article',
          title: content.title || {},
          excerpt: content.excerpt || {},
          content: content.content || {},
          featured_image: content.featured_image || null,
          seo_title: content.seo_title || {},
          seo_description: content.seo_description || {},
          category_id: content.category_id || null,
          status: content.status || 'draft',
          scheduled_for: content.scheduled_for || null,
          created_by: userData.user.id,
        }])
        .select()
        .single();

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Treść została utworzona'
      });
      
      await fetchContents();
      return data;
    } catch (error) {
      console.error('Error creating content:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się utworzyć treści',
        variant: 'destructive'
      });
      return null;
    }
  };

  const updateContent = async (id: string, content: Partial<CMSContent>) => {
    try {
      const { error } = await supabase
        .from('cms_content')
        .update(content)
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Treść została zaktualizowana'
      });
      
      await fetchContents();
      return true;
    } catch (error) {
      console.error('Error updating content:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaktualizować treści',
        variant: 'destructive'
      });
      return false;
    }
  };

  const deleteContent = async (id: string) => {
    try {
      const { error } = await supabase
        .from('cms_content')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Treść została usunięta'
      });
      
      await fetchContents();
      return true;
    } catch (error) {
      console.error('Error deleting content:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć treści',
        variant: 'destructive'
      });
      return false;
    }
  };

  const publishContent = async (id: string) => {
    return updateContent(id, { 
      status: 'published', 
      published_at: new Date().toISOString() 
    });
  };

  const scheduleContent = async (id: string, scheduledFor: string) => {
    return updateContent(id, { 
      status: 'scheduled', 
      scheduled_for: scheduledFor 
    });
  };

  const archiveContent = async (id: string) => {
    return updateContent(id, { status: 'archived' });
  };

  const unpublishContent = async (id: string) => {
    return updateContent(id, { 
      status: 'draft', 
      published_at: null 
    });
  };

  return {
    contents,
    totalCount,
    hasMore,
    isLoading,
    isLoadingMore,
    error,
    fetchContents: () => fetchContents(false),
    loadMore,
    createContent,
    updateContent,
    deleteContent,
    publishContent,
    scheduleContent,
    archiveContent,
    unpublishContent
  };
}

export function useCategories() {
  const [categories, setCategories] = useState<CMSCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('cms_categories')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      
      const parsedData = (data || []).map(item => ({
        ...item,
        name: typeof item.name === 'string' ? JSON.parse(item.name) : (item.name || {}),
        description: typeof item.description === 'string' ? JSON.parse(item.description) : (item.description || {}),
      }));
      
      setCategories(parsedData as CMSCategory[]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const createCategory = async (category: Partial<CMSCategory>) => {
    try {
      const { data, error } = await supabase
        .from('cms_categories')
        .insert([{
          slug: category.slug || '',
          name: category.name || {},
          description: category.description || {},
          icon: category.icon || null,
          display_order: category.display_order || 0,
          is_active: category.is_active ?? true,
        }])
        .select()
        .single();

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Kategoria została utworzona'
      });
      
      await fetchCategories();
      return data;
    } catch (error) {
      console.error('Error creating category:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się utworzyć kategorii',
        variant: 'destructive'
      });
      return null;
    }
  };

  const updateCategory = async (id: string, category: Partial<CMSCategory>) => {
    try {
      const { error } = await supabase
        .from('cms_categories')
        .update(category)
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Kategoria została zaktualizowana'
      });
      
      await fetchCategories();
      return true;
    } catch (error) {
      console.error('Error updating category:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaktualizować kategorii',
        variant: 'destructive'
      });
      return false;
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      const { error } = await supabase
        .from('cms_categories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Kategoria została usunięta'
      });
      
      await fetchCategories();
      return true;
    } catch (error) {
      console.error('Error deleting category:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć kategorii',
        variant: 'destructive'
      });
      return false;
    }
  };

  return {
    categories,
    isLoading,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory
  };
}

export function useTags() {
  const [tags, setTags] = useState<CMSTag[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchTags = useCallback(async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('cms_tags')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const parsedData = (data || []).map(item => ({
        ...item,
        name: typeof item.name === 'string' ? JSON.parse(item.name) : (item.name || {}),
      }));
      
      setTags(parsedData as CMSTag[]);
    } catch (error) {
      console.error('Error fetching tags:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTags();
  }, [fetchTags]);

  const createTag = async (tag: Partial<CMSTag>) => {
    try {
      const { data, error } = await supabase
        .from('cms_tags')
        .insert([{
          slug: tag.slug || '',
          name: tag.name || {},
          color: tag.color || '#8B5CF6',
        }])
        .select()
        .single();

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Tag został utworzony'
      });
      
      await fetchTags();
      return data;
    } catch (error) {
      console.error('Error creating tag:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się utworzyć tagu',
        variant: 'destructive'
      });
      return null;
    }
  };

  const updateTag = async (id: string, tag: Partial<CMSTag>) => {
    try {
      const { error } = await supabase
        .from('cms_tags')
        .update(tag)
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Tag został zaktualizowany'
      });
      
      await fetchTags();
      return true;
    } catch (error) {
      console.error('Error updating tag:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się zaktualizować tagu',
        variant: 'destructive'
      });
      return false;
    }
  };

  const deleteTag = async (id: string) => {
    try {
      const { error } = await supabase
        .from('cms_tags')
        .delete()
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: 'Sukces',
        description: 'Tag został usunięty'
      });
      
      await fetchTags();
      return true;
    } catch (error) {
      console.error('Error deleting tag:', error);
      toast({
        title: 'Błąd',
        description: 'Nie udało się usunąć tagu',
        variant: 'destructive'
      });
      return false;
    }
  };

  return {
    tags,
    isLoading,
    fetchTags,
    createTag,
    updateTag,
    deleteTag
  };
}

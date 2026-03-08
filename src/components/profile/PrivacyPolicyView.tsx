import { useEffect, useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { Loader2 } from 'lucide-react';
import { LegalContentSection } from '@/components/profile/LegalContentSection';

interface PrivacyPolicyViewProps {
  onBack: () => void;
}

export function PrivacyPolicyView({ onBack }: PrivacyPolicyViewProps) {
  const { t, language } = useLanguage();
  const [content, setContent] = useState<string | null>(null);
  const [contentEn, setContentEn] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPolicy = async () => {
      setLoading(true);
      const queries = [
        supabase.from('app_settings').select('value').eq('key', `privacy_policy_${language}`).maybeSingle(),
        ...(language !== 'en' ? [supabase.from('app_settings').select('value').eq('key', 'privacy_policy_en').maybeSingle()] : []),
      ];
      const results = await Promise.all(queries);
      setContent(results[0].data?.value || null);
      if (language !== 'en') {
        setContentEn(results[1]?.data?.value || null);
      }
      setLoading(false);
    };
    fetchPolicy();
  }, [language]);

  return (
    <div className="min-h-screen pb-24">
      <PageHeader title={t('settings.privacy')} onBack={onBack} />
      <div className="px-4">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-gold animate-spin" />
          </div>
        ) : (
          <div className="space-y-6">
            {language === 'en' ? (
              <LegalContentSection content={content} language="en" emptyMessage={t('settings.privacyPolicyEmpty')} />
            ) : (
              <>
                <LegalContentSection content={content} language={language} emptyMessage={t('settings.privacyPolicyEmpty')} />
                <LegalContentSection content={contentEn} language="en" emptyMessage={t('settings.privacyPolicyEmpty')} />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

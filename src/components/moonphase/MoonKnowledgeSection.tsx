import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { moonKnowledgeArticles, MoonKnowledgeArticle } from '@/data/moonKnowledgeArticles';
import { ChevronDown, BookOpen } from 'lucide-react';

export function MoonKnowledgeSection() {
  const { language, t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className="px-4 mb-6"
    >
      <div className="flex items-center gap-2 mb-3">
        <BookOpen className="w-4 h-4 text-primary" />
        <h3 className="font-display text-sm text-foreground">{t('moonPhase.knowledge')}</h3>
      </div>

      <div className="space-y-2">
        {moonKnowledgeArticles.map((article, i) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 + i * 0.05 }}
          >
            <ArticleCard
              article={article}
              language={language}
              isExpanded={expandedId === article.id}
              onToggle={() => toggle(article.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function ArticleCard({
  article,
  language,
  isExpanded,
  onToggle,
}: {
  article: MoonKnowledgeArticle;
  language: string;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const lang = language as keyof typeof article.title;
  const title = article.title[lang] || article.title.en;
  const summary = article.summary[lang] || article.summary.en;
  const content = article.content[lang] || article.content.en;

  return (
    <div className="bg-card/60 backdrop-blur-sm border border-border/40 rounded-xl overflow-hidden shadow-sm">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-3.5 text-left hover:bg-accent/20 active:bg-accent/30 transition-colors"
      >
        <span className="text-xl shrink-0">{article.icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground leading-snug">{title}</p>
          {!isExpanded && (
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{summary}</p>
          )}
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-3.5 pb-4 space-y-2.5">
              {content.map((paragraph, i) => (
                <p key={i} className="text-sm text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

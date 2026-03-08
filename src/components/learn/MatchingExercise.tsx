import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Check, X, RotateCcw, Link2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

interface MatchPair {
  id: string;
  left: string;
  right: string;
}

interface MatchingExerciseProps {
  title: string;
  description?: string;
  pairs: MatchPair[];
  onComplete?: (score: number) => void;
  exerciseId: string;
}

export function MatchingExercise({
  title,
  description,
  pairs,
  onComplete,
  exerciseId: _exerciseId,
}: MatchingExerciseProps) {
  const { t } = useLanguage();
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [shuffledRight] = useState(() => 
    [...pairs].map(p => ({ id: p.id, right: p.right })).sort(() => Math.random() - 0.5)
  );

  const handleLeftClick = useCallback((id: string) => {
    if (isCompleted) return;
    
    // If already matched, unselect
    if (matches[id]) {
      const newMatches = { ...matches };
      delete newMatches[id];
      setMatches(newMatches);
      return;
    }

    setSelectedLeft(id);

    // If right is already selected, create match
    if (selectedRight) {
      setMatches(prev => ({ ...prev, [id]: selectedRight }));
      setSelectedLeft(null);
      setSelectedRight(null);
    }
  }, [isCompleted, matches, selectedRight]);

  const handleRightClick = useCallback((id: string) => {
    if (isCompleted) return;

    // Check if this right item is already matched
    const matchedLeft = Object.entries(matches).find(([_, rightId]) => rightId === id)?.[0];
    if (matchedLeft) {
      const newMatches = { ...matches };
      delete newMatches[matchedLeft];
      setMatches(newMatches);
      return;
    }

    setSelectedRight(id);

    // If left is already selected, create match
    if (selectedLeft) {
      setMatches(prev => ({ ...prev, [selectedLeft]: id }));
      setSelectedLeft(null);
      setSelectedRight(null);
    }
  }, [isCompleted, matches, selectedLeft]);

  const checkAnswers = useCallback(() => {
    setIsCompleted(true);

    let correct = 0;
    for (const pair of pairs) {
      if (matches[pair.id] === pair.id) {
        correct++;
      }
    }

    const score = Math.round((correct / pairs.length) * 100);
    onComplete?.(score);
  }, [matches, pairs, onComplete]);

  const reset = useCallback(() => {
    setMatches({});
    setSelectedLeft(null);
    setSelectedRight(null);
    setIsCompleted(false);
  }, []);

  const allMatched = Object.keys(matches).length === pairs.length;

  const getMatchResult = (leftId: string) => {
    if (!isCompleted) return null;
    const matchedRightId = matches[leftId];
    if (!matchedRightId) return null;
    return matchedRightId === leftId ? 'correct' : 'incorrect';
  };

  const isRightMatched = (rightId: string) => {
    return Object.values(matches).includes(rightId);
  };

  const correctCount = isCompleted
    ? pairs.filter(p => matches[p.id] === p.id).length
    : 0;

  return (
    <Card className="p-6 bg-card/50 border-gold/20">
      <div className="space-y-4">
        <div>
          <h4 className="font-display text-lg text-foreground">{title}</h4>
          {description && (
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          )}
        </div>

        {!isCompleted && (
          <p className="text-sm text-muted-foreground">{t('matchingExercise.matchHint')}</p>
        )}

        {/* Matching grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Left column */}
          <div className="space-y-2">
            {pairs.map((pair) => {
              const matchResult = getMatchResult(pair.id);
              const isSelected = selectedLeft === pair.id;
              const isMatched = !!matches[pair.id];

              return (
                <motion.button
                  key={`left-${pair.id}`}
                  onClick={() => handleLeftClick(pair.id)}
                  disabled={isCompleted}
                  className={`w-full p-3 rounded-lg text-left text-sm transition-all border ${
                    matchResult === 'correct'
                      ? 'bg-green-500/20 border-green-500/50 text-green-400'
                      : matchResult === 'incorrect'
                      ? 'bg-red-500/20 border-red-500/50 text-red-400'
                      : isSelected
                      ? 'bg-gold/20 border-gold/50 text-gold'
                      : isMatched
                      ? 'bg-cosmic/20 border-cosmic/50 text-cosmic-light'
                      : 'bg-muted/30 border-muted-foreground/20 hover:border-gold/30'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex-1">{pair.left}</span>
                    {isMatched && !isCompleted && (
                      <Link2 className="w-4 h-4 text-cosmic-light" />
                    )}
                    {matchResult === 'correct' && <Check className="w-4 h-4" />}
                    {matchResult === 'incorrect' && <X className="w-4 h-4" />}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right column */}
          <div className="space-y-2">
            {shuffledRight.map((item) => {
              const isSelected = selectedRight === item.id;
              const isMatched = isRightMatched(item.id);
              const matchEntry = Object.entries(matches).find(([_, rightId]) => rightId === item.id);
              const matchResult = isCompleted && matchEntry
                ? matchEntry[0] === item.id ? 'correct' : 'incorrect'
                : null;

              return (
                <motion.button
                  key={`right-${item.id}`}
                  onClick={() => handleRightClick(item.id)}
                  disabled={isCompleted}
                  className={`w-full p-3 rounded-lg text-left text-sm transition-all border ${
                    matchResult === 'correct'
                      ? 'bg-green-500/20 border-green-500/50 text-green-400'
                      : matchResult === 'incorrect'
                      ? 'bg-red-500/20 border-red-500/50 text-red-400'
                      : isSelected
                      ? 'bg-gold/20 border-gold/50 text-gold'
                      : isMatched
                      ? 'bg-cosmic/20 border-cosmic/50 text-cosmic-light'
                      : 'bg-muted/30 border-muted-foreground/20 hover:border-gold/30'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex-1">{item.right}</span>
                    {isMatched && !isCompleted && (
                      <Link2 className="w-4 h-4 text-cosmic-light" />
                    )}
                    {matchResult === 'correct' && <Check className="w-4 h-4" />}
                    {matchResult === 'incorrect' && <X className="w-4 h-4" />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {isCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-lg bg-muted/30 text-center"
          >
            <p className="text-lg font-display">
              {t('matchingExercise.score')}: {correctCount}/{pairs.length} ({Math.round((correctCount / pairs.length) * 100)}%)
            </p>
            {correctCount === pairs.length && (
              <p className="text-green-400 text-sm mt-1">🎉 {t('matchingExercise.completed')}</p>
            )}
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex gap-2 justify-end">
          {isCompleted ? (
            <Button variant="outline" size="sm" onClick={reset}>
              <RotateCcw className="w-4 h-4 mr-1" />
              {t('matchingExercise.reset')}
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={checkAnswers}
              disabled={!allMatched}
              className="bg-gold/20 hover:bg-gold/30 text-gold border border-gold/30"
            >
              <Check className="w-4 h-4 mr-1" />
              {t('matchingExercise.checkAnswers')}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

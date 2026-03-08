import { useState, useRef, useEffect, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { LOCALIZED_CITIES } from '@/data/cities';
import { cn } from '@/lib/utils';

interface CityAutocompleteProps {
  defaultValue: string;
  placeholder?: string;
  onSave: (value: string) => Promise<void>;
  className?: string;
  language?: string;
}

export function CityAutocomplete({ defaultValue, placeholder, onSave, className, language = 'en' }: CityAutocompleteProps) {
  const [value, setValue] = useState(defaultValue);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const isSelectingRef = useRef(false);

  // Sync when profile reloads
  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const cities = LOCALIZED_CITIES[language] || LOCALIZED_CITIES.en;

  const filterCities = useCallback((query: string) => {
    if (query.length < 2) return [];
    const q = query.toLowerCase();
    return cities.filter(city => city.toLowerCase().includes(q)).slice(0, 7);
  }, [cities]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setValue(v);
    const filtered = filterCities(v);
    setSuggestions(filtered);
    setShowSuggestions(filtered.length > 0);
  };

  const selectCity = (city: string) => {
    isSelectingRef.current = true;
    setValue(city);
    setShowSuggestions(false);
    onSave(city);
  };

  const handleBlur = () => {
    setTimeout(() => {
      if (isSelectingRef.current) {
        isSelectingRef.current = false;
        return;
      }
      setShowSuggestions(false);
      const trimmed = value.trim();
      if (trimmed !== defaultValue) {
        onSave(trimmed);
      }
    }, 150);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <Input
        type="text"
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={() => {
          const filtered = filterCities(value);
          if (filtered.length > 0) setShowSuggestions(true);
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={cn(className)}
      />
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-popover border border-border rounded-md shadow-lg max-h-48 overflow-y-auto">
          {suggestions.map((city) => (
            <button
              key={city}
              type="button"
              className="w-full text-left px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
              onMouseDown={(e) => {
                e.preventDefault();
                selectCity(city);
              }}
            >
              {city}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

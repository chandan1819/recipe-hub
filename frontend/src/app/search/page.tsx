'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { recipes, cuisines, difficulties } from '@/data/recipes';
import { cn } from '@/lib/utils';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCuisine = searchParams.get('cuisine') || 'All';

  const [query, setQuery] = useState(initialQuery);
  const [cuisine, setCuisine] = useState(initialCuisine);
  const [difficulty, setDifficulty] = useState('All');
  const [maxTime, setMaxTime] = useState(300);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const results = useMemo(() => {
    let filtered = [...recipes];

    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.tags.some((t) => t.includes(q)) ||
          r.ingredients.some((i) => i.name.toLowerCase().includes(q)) ||
          r.cuisine.toLowerCase().includes(q)
      );
    }

    if (cuisine !== 'All') filtered = filtered.filter((r) => r.cuisine === cuisine);
    if (difficulty !== 'All') filtered = filtered.filter((r) => r.difficulty === difficulty);
    filtered = filtered.filter((r) => r.totalTime <= maxTime);

    return filtered;
  }, [query, cuisine, difficulty, maxTime]);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Explore Recipes
          </motion.h1>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by recipe, ingredient, or cuisine..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input-field pl-12 pr-12 py-4 text-lg rounded-2xl"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-500 mr-2">Cuisine:</span>
            {['All', ...cuisines.slice(0, 6)].map((c) => (
              <button
                key={c}
                onClick={() => setCuisine(c)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                  cuisine === c
                    ? 'bg-brand-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={cn('btn-secondary text-sm py-2 px-4', showAdvanced && 'border-brand-500 text-brand-500')}
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" /> Advanced
          </button>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mb-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div>
              <label className="text-sm font-semibold mb-2 block">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="input-field"
              >
                <option value="All">Any</option>
                {difficulties.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold mb-2 block">Max Time: {maxTime} min</label>
              <input
                type="range"
                min={10}
                max={300}
                step={10}
                value={maxTime}
                onChange={(e) => setMaxTime(Number(e.target.value))}
                className="w-full accent-brand-500"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>10 min</span>
                <span>5 hrs</span>
              </div>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => { setCuisine('All'); setDifficulty('All'); setMaxTime(300); setQuery(''); }}
                className="btn-secondary text-sm w-full"
              >
                Clear All Filters
              </button>
            </div>
          </motion.div>
        )}

        {/* Results */}
        <div className="mb-4">
          <p className="text-sm text-gray-500">
            {results.length} recipe{results.length !== 1 ? 's' : ''} found
            {query && <span> for &ldquo;{query}&rdquo;</span>}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map((recipe, i) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🍳</p>
            <p className="text-xl font-serif font-bold mb-2">No recipes found</p>
            <p className="text-gray-500">Try different keywords or adjust your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="pt-24 pb-16 min-h-screen flex items-center justify-center">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}

'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Filter, Grid3X3, LayoutList } from 'lucide-react';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { recipes, cuisines, categories, difficulties } from '@/data/recipes';
import { cn } from '@/lib/utils';

export default function RecipesPage() {
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState<'rating' | 'newest' | 'quickest'>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...recipes];

    if (selectedCuisine !== 'All') result = result.filter((r) => r.cuisine === selectedCuisine);
    if (selectedCategory !== 'All') result = result.filter((r) => r.category === selectedCategory);
    if (selectedDifficulty !== 'All') result = result.filter((r) => r.difficulty === selectedDifficulty);

    switch (sortBy) {
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
      case 'quickest': result.sort((a, b) => a.totalTime - b.totalTime); break;
    }

    return result;
  }, [selectedCuisine, selectedCategory, selectedDifficulty, sortBy]);

  const FilterPill = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
    <button
      onClick={onClick}
      className={cn(
        'px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap',
        active
          ? 'bg-brand-500 text-white shadow-sm'
          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif font-bold"
          >
            All Recipes
          </motion.h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            {filtered.length} recipes to explore
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn('btn-secondary text-sm py-2 px-4', showFilters && 'border-brand-500 text-brand-500')}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </button>

          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="input-field text-sm py-2 px-3 w-auto"
            >
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
              <option value="quickest">Quickest</option>
            </select>

            <div className="hidden sm:flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn('p-1.5 rounded-md', viewMode === 'grid' && 'bg-white dark:bg-gray-700 shadow-sm')}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('masonry')}
                className={cn('p-1.5 rounded-md', viewMode === 'masonry' && 'bg-white dark:bg-gray-700 shadow-sm')}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl"
          >
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Cuisine</h4>
                <div className="flex flex-wrap gap-2">
                  <FilterPill label="All" active={selectedCuisine === 'All'} onClick={() => setSelectedCuisine('All')} />
                  {cuisines.map((c) => (
                    <FilterPill key={c} label={c} active={selectedCuisine === c} onClick={() => setSelectedCuisine(c)} />
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Category</h4>
                <div className="flex flex-wrap gap-2">
                  <FilterPill label="All" active={selectedCategory === 'All'} onClick={() => setSelectedCategory('All')} />
                  {categories.map((c) => (
                    <FilterPill key={c} label={c} active={selectedCategory === c} onClick={() => setSelectedCategory(c)} />
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Difficulty</h4>
                <div className="flex flex-wrap gap-2">
                  <FilterPill label="All" active={selectedDifficulty === 'All'} onClick={() => setSelectedDifficulty('All')} />
                  {difficulties.map((d) => (
                    <FilterPill key={d} label={d} active={selectedDifficulty === d} onClick={() => setSelectedDifficulty(d)} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Recipe Grid */}
        {filtered.length > 0 ? (
          <div
            className={cn(
              viewMode === 'masonry'
                ? 'masonry-grid'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            )}
          >
            {filtered.map((recipe, i) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-400">No recipes found matching your filters.</p>
            <button
              onClick={() => {
                setSelectedCuisine('All');
                setSelectedCategory('All');
                setSelectedDifficulty('All');
              }}
              className="btn-primary mt-4"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

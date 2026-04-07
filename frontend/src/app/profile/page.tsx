'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Heart, BookOpen, Settings, LogOut } from 'lucide-react';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { recipes } from '@/data/recipes';
import { useFavoritesStore } from '@/lib/store';

export default function ProfilePage() {
  const { favorites } = useFavoritesStore();

  const savedRecipes = useMemo(
    () => recipes.filter((r) => favorites.includes(r.id)),
    [favorites]
  );

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-10 pb-8 border-b border-gray-200 dark:border-gray-800"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-2xl font-bold">
            G
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-serif font-bold">Guest User</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Sign in to sync your favorites across devices</p>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary text-sm py-2 px-4">
              <Settings className="w-4 h-4 mr-2" /> Settings
            </button>
            <button className="btn-secondary text-sm py-2 px-4 text-red-500 border-red-200 hover:border-red-500">
              <LogOut className="w-4 h-4 mr-2" /> Sign Out
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Heart, label: 'Saved Recipes', value: favorites.length, color: 'text-red-500' },
            { icon: BookOpen, label: 'Recipes Tried', value: 0, color: 'text-brand-500' },
          ].map((stat) => (
            <div key={stat.label} className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-5">
              <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Saved Recipes */}
        <div>
          <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" /> Saved Recipes
          </h2>

          {savedRecipes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {savedRecipes.map((recipe, i) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 dark:bg-gray-900 rounded-2xl">
              <Heart className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-serif font-bold mb-2">No saved recipes yet</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-4">Browse recipes and tap the heart icon to save your favorites.</p>
              <a href="/recipes" className="btn-primary">Browse Recipes</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

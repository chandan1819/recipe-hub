'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Clock, Users, BarChart3, Star, Heart, Share2, Printer,
  ChevronLeft, Play, Lightbulb, Flame,
} from 'lucide-react';
import { recipes } from '@/data/recipes';
import { formatTime, cn } from '@/lib/utils';
import { useFavoritesStore } from '@/lib/store';
import { RecipeCard } from '@/components/recipe/RecipeCard';

export default function RecipeDetailPage() {
  const params = useParams();
  const recipe = recipes.find((r) => r.slug === params.slug);
  const { toggleFavorite, isFavorite } = useFavoritesStore();

  const relatedRecipes = useMemo(() => {
    if (!recipe) return [];
    return recipes
      .filter((r) => r.id !== recipe.id && (r.cuisine === recipe.cuisine || r.category === recipe.category))
      .slice(0, 3);
  }, [recipe]);

  if (!recipe) {
    return (
      <div className="pt-32 pb-16 text-center min-h-screen">
        <h1 className="text-2xl font-serif font-bold">Recipe Not Found</h1>
        <Link href="/recipes" className="btn-primary mt-4 inline-flex">Browse Recipes</Link>
      </div>
    );
  }

  const saved = isFavorite(recipe.id);
  const ingredientGroups = recipe.ingredients.reduce<Record<string, typeof recipe.ingredients>>((acc, ing) => {
    const group = ing.group || 'Main';
    if (!acc[group]) acc[group] = [];
    acc[group].push(ing);
    return acc;
  }, {});

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <Image src={recipe.image} alt={recipe.title} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <div className="absolute top-6 left-6">
          <Link
            href="/recipes"
            className="flex items-center gap-2 text-white/90 hover:text-white bg-black/30 backdrop-blur-sm px-3 py-2 rounded-full text-sm transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-brand-500 text-white text-sm font-medium rounded-full">{recipe.cuisine}</span>
            <span className="px-3 py-1 bg-white/20 text-white text-sm rounded-full backdrop-blur-sm">{recipe.category}</span>
            <span className="px-3 py-1 bg-white/20 text-white text-sm rounded-full backdrop-blur-sm">{recipe.difficulty}</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-serif font-bold text-white max-w-3xl leading-tight"
          >
            {recipe.title}
          </motion.h1>

          <div className="flex items-center gap-4 mt-4 text-white/80 text-sm">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-white">{recipe.rating}</span>
              <span>({recipe.reviewCount} reviews)</span>
            </div>
            <span className="text-white/40">|</span>
            <span>By {recipe.author.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quick Stats + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-brand-500" />
              <div>
                <p className="font-medium">Total Time</p>
                <p className="text-gray-500">{formatTime(recipe.totalTime)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-brand-500" />
              <div>
                <p className="font-medium">Servings</p>
                <p className="text-gray-500">{recipe.servings}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-brand-500" />
              <div>
                <p className="font-medium">Calories</p>
                <p className="text-gray-500">{recipe.nutrition.calories} kcal</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleFavorite(recipe.id)}
              className={cn('btn-secondary text-sm py-2 px-4', saved && 'border-red-500 text-red-500')}
            >
              <Heart className={cn('w-4 h-4 mr-2', saved && 'fill-red-500')} />
              {saved ? 'Saved' : 'Save'}
            </button>
            <button onClick={() => window.print()} className="btn-secondary text-sm py-2 px-4">
              <Printer className="w-4 h-4 mr-2" /> Print
            </button>
            <button className="btn-secondary text-sm py-2 px-4">
              <Share2 className="w-4 h-4 mr-2" /> Share
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 py-10">
          {/* Left: Description + Steps */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{recipe.description}</p>
            </div>

            {/* Video */}
            {recipe.videoUrl && (
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 flex items-center gap-2">
                  <Play className="w-5 h-5 text-brand-500" /> Watch the Video
                </h2>
                <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <iframe
                    src={recipe.videoUrl}
                    title={`${recipe.title} video`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Steps */}
            <div>
              <h2 className="text-2xl font-serif font-bold mb-6">Instructions</h2>
              <div className="space-y-6">
                {recipe.steps.map((step) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-brand-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{step.instruction}</p>
                      {step.tip && (
                        <div className="mt-2 flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-sm">
                          <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                          <span className="text-amber-800 dark:text-amber-200">{step.tip}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Ingredients + Nutrition */}
          <div className="space-y-8">
            {/* Ingredients */}
            <div className="sticky top-24 bg-gray-50 dark:bg-gray-900 rounded-2xl p-6">
              <h2 className="text-2xl font-serif font-bold mb-4">Ingredients</h2>
              <p className="text-sm text-gray-500 mb-4">For {recipe.servings} servings</p>

              {Object.entries(ingredientGroups).map(([group, ingredients]) => (
                <div key={group} className="mb-4">
                  {Object.keys(ingredientGroups).length > 1 && (
                    <h4 className="text-sm font-semibold text-brand-500 uppercase tracking-wider mb-2">{group}</h4>
                  )}
                  <ul className="space-y-2">
                    {ingredients.map((ing, i) => (
                      <li key={i} className="flex items-center gap-3 py-1.5 border-b border-gray-200 dark:border-gray-700 last:border-0">
                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500" />
                        <span className="text-sm">
                          {ing.amount && <strong>{ing.amount} {ing.unit}</strong>} {ing.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Nutrition */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6">
              <h3 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-brand-500" /> Nutrition per Serving
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Calories', value: `${recipe.nutrition.calories}`, unit: 'kcal' },
                  { label: 'Protein', value: `${recipe.nutrition.protein}`, unit: 'g' },
                  { label: 'Carbs', value: `${recipe.nutrition.carbs}`, unit: 'g' },
                  { label: 'Fat', value: `${recipe.nutrition.fat}`, unit: 'g' },
                  { label: 'Fiber', value: `${recipe.nutrition.fiber}`, unit: 'g' },
                  { label: 'Sugar', value: `${recipe.nutrition.sugar}`, unit: 'g' },
                ].map((item) => (
                  <div key={item.label} className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                    <p className="font-bold text-lg">{item.value}<span className="text-xs text-gray-400 ml-0.5">{item.unit}</span></p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Recipes */}
        {relatedRecipes.length > 0 && (
          <section className="py-10 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-2xl font-serif font-bold mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedRecipes.map((r, i) => (
                <RecipeCard key={r.id} recipe={r} index={i} variant="compact" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { recipes } from '@/data/recipes';

export function LatestRecipes() {
  const latest = [...recipes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-10">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-brand-500 font-medium text-sm uppercase tracking-wider"
        >
          Fresh From the Kitchen
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mt-2"
        >
          Latest Recipes
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {latest.map((recipe, i) => (
          <RecipeCard key={recipe.id} recipe={recipe} index={i} variant="compact" />
        ))}
      </div>
    </section>
  );
}

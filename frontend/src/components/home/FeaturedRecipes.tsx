'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { RecipeCard } from '@/components/recipe/RecipeCard';
import { recipes } from '@/data/recipes';

export function FeaturedRecipes() {
  const featured = recipes.filter((r) => r.rating >= 4.8).slice(0, 6);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-10">
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-500 font-medium text-sm uppercase tracking-wider"
          >
            Editor&apos;s Picks
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading mt-2"
          >
            Featured Recipes
          </motion.h2>
        </div>
        <Link
          href="/recipes"
          className="hidden sm:flex items-center gap-2 text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors"
        >
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((recipe, i) => (
          <RecipeCard key={recipe.id} recipe={recipe} index={i} />
        ))}
      </div>

      <div className="mt-8 text-center sm:hidden">
        <Link href="/recipes" className="btn-secondary">
          View All Recipes <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </section>
  );
}

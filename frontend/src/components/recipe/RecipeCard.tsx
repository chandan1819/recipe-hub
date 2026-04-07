'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Star, Heart, Play } from 'lucide-react';
import { Recipe } from '@/types';
import { formatTime, cn } from '@/lib/utils';
import { useFavoritesStore } from '@/lib/store';

interface RecipeCardProps {
  recipe: Recipe;
  index?: number;
  variant?: 'default' | 'featured' | 'compact';
}

export function RecipeCard({ recipe, index = 0, variant = 'default' }: RecipeCardProps) {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const saved = isFavorite(recipe.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={cn(
        'recipe-card group',
        variant === 'featured' && 'md:col-span-2 md:row-span-2'
      )}
    >
      <Link href={`/recipe/${recipe.slug}`} className="block">
        {/* Image Container */}
        <div
          className={cn(
            'relative overflow-hidden',
            variant === 'featured' ? 'aspect-[4/3]' : variant === 'compact' ? 'aspect-[3/2]' : 'aspect-[4/5]'
          )}
        >
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Video indicator */}
          {recipe.videoUrl && (
            <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/60 text-white text-xs font-medium px-2 py-1 rounded-full backdrop-blur-sm">
              <Play className="w-3 h-3 fill-current" />
              Video
            </div>
          )}

          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(recipe.id);
            }}
            className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform"
            aria-label={saved ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              className={cn('w-4 h-4 transition-colors', saved ? 'fill-red-500 text-red-500' : 'text-gray-600')}
            />
          </button>

          {/* Bottom info overlay */}
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-2 text-white text-xs">
              <span className="px-2 py-0.5 bg-brand-500 rounded-full font-medium">
                {recipe.cuisine}
              </span>
              <span className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full">
                {recipe.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-serif font-bold text-lg leading-tight mb-2 group-hover:text-brand-500 transition-colors line-clamp-2">
            {recipe.title}
          </h3>

          {variant !== 'compact' && (
            <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-3">
              {recipe.description}
            </p>
          )}

          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{formatTime(recipe.totalTime)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-gray-900 dark:text-gray-100">{recipe.rating}</span>
              <span>({recipe.reviewCount})</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

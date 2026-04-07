'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const cuisineData = [
  { name: 'Italian', image: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=400&q=80', count: 156 },
  { name: 'Japanese', image: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=400&q=80', count: 98 },
  { name: 'Indian', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', count: 134 },
  { name: 'Thai', image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=400&q=80', count: 87 },
  { name: 'French', image: 'https://images.unsplash.com/photo-1608855238293-a8853e7f7c98?w=400&q=80', count: 112 },
  { name: 'Korean', image: 'https://images.unsplash.com/photo-1583224964978-2257b960c3ac?w=400&q=80', count: 76 },
];

export function CuisineExplorer() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-500 font-medium text-sm uppercase tracking-wider"
          >
            World Flavors
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading mt-2"
          >
            Explore by Cuisine
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cuisineData.map((cuisine, i) => (
            <motion.div
              key={cuisine.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                href={`/search?cuisine=${cuisine.name}`}
                className="group block relative aspect-square rounded-2xl overflow-hidden"
              >
                <Image
                  src={cuisine.image}
                  alt={cuisine.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 16vw"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <span className="font-serif font-bold text-lg">{cuisine.name}</span>
                  <span className="text-xs text-gray-300 mt-1">{cuisine.count} recipes</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

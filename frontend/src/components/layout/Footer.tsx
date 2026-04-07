import Link from 'next/link';
import { ChefHat } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <ChefHat className="w-7 h-7 text-brand-500" />
              <span className="text-lg font-serif font-bold">
                Taste<span className="text-brand-500">Craft</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Discover extraordinary recipes from world-class chefs. Cook with confidence.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-900 dark:text-gray-100">
              Explore
            </h4>
            <ul className="space-y-2">
              {['Recipes', 'Quick & Easy', 'Healthy', 'Vegetarian', 'Desserts'].map((item) => (
                <li key={item}>
                  <Link href="/recipes" className="text-sm text-gray-500 hover:text-brand-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-900 dark:text-gray-100">
              Cuisines
            </h4>
            <ul className="space-y-2">
              {['Italian', 'Japanese', 'Indian', 'Thai', 'French'].map((item) => (
                <li key={item}>
                  <Link href={`/search?cuisine=${item}`} className="text-sm text-gray-500 hover:text-brand-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-900 dark:text-gray-100">
              Company
            </h4>
            <ul className="space-y-2">
              {['About Us', 'Contact', 'Careers', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-gray-500 hover:text-brand-500 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} TasteCraft. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

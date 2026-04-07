import { Hero } from '@/components/home/Hero';
import { FeaturedRecipes } from '@/components/home/FeaturedRecipes';
import { CuisineExplorer } from '@/components/home/CuisineExplorer';
import { LatestRecipes } from '@/components/home/LatestRecipes';
import { Newsletter } from '@/components/home/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedRecipes />
      <CuisineExplorer />
      <LatestRecipes />
      <Newsletter />
    </>
  );
}

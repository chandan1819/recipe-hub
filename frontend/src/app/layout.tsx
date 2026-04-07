import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'TasteCraft — Discover Extraordinary Recipes',
  description: 'Explore thousands of curated recipes from world-class chefs. Find your next favorite dish with TasteCraft.',
  keywords: ['recipes', 'cooking', 'food', 'chef', 'cuisine'],
  openGraph: {
    title: 'TasteCraft — Discover Extraordinary Recipes',
    description: 'Explore thousands of curated recipes from world-class chefs.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

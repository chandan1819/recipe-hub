export interface Recipe {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  videoUrl?: string;
  prepTime: number;
  cookTime: number;
  totalTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  cuisine: string;
  category: string;
  tags: string[];
  ingredients: Ingredient[];
  steps: Step[];
  nutrition: Nutrition;
  author: Author;
  rating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
  group?: string;
}

export interface Step {
  number: number;
  instruction: string;
  tip?: string;
  image?: string;
}

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  savedRecipes: string[];
  createdAt: string;
}

export interface SearchFilters {
  query: string;
  cuisine: string;
  difficulty: string;
  maxTime: number;
  category: string;
  sortBy: 'relevance' | 'rating' | 'newest' | 'quickest';
}

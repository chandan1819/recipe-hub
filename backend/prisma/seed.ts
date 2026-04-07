import { PrismaClient, Difficulty } from '@prisma/client';
import { v4 as uuid } from 'uuid';

const prisma = new PrismaClient();

const recipesData = [
  {
    title: 'Tuscan Sun-Dried Tomato Pasta',
    slug: 'tuscan-sun-dried-tomato-pasta',
    description: 'A rich and creamy pasta dish featuring sun-dried tomatoes, fresh spinach, and garlic in a luxurious parmesan cream sauce.',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
    prepTime: 10, cookTime: 25, totalTime: 35, servings: 4,
    difficulty: Difficulty.Easy,
    cuisine: 'Italian', category: 'Pasta',
    tags: ['pasta', 'italian', 'vegetarian', 'quick', 'creamy'],
    ingredients: [
      { name: 'Penne pasta', amount: '400', unit: 'g' },
      { name: 'Sun-dried tomatoes', amount: '1', unit: 'cup' },
      { name: 'Heavy cream', amount: '1', unit: 'cup' },
      { name: 'Fresh spinach', amount: '3', unit: 'cups' },
      { name: 'Garlic cloves', amount: '4', unit: 'cloves' },
      { name: 'Parmesan cheese', amount: '1/2', unit: 'cup' },
    ],
    steps: [
      { number: 1, instruction: 'Bring a large pot of salted water to a boil. Cook penne until al dente.' },
      { number: 2, instruction: 'Heat olive oil, add garlic and sun-dried tomatoes. Cook for 2 minutes.' },
      { number: 3, instruction: 'Add cream, spinach, and season. Toss with pasta and parmesan.' },
    ],
    nutrition: { calories: 520, protein: 18, carbs: 62, fat: 24, fiber: 4, sugar: 6 },
    rating: 4.8, reviewCount: 342,
  },
  {
    title: 'Crispy Korean Fried Chicken',
    slug: 'crispy-korean-fried-chicken',
    description: 'Double-fried chicken coated in a sticky, sweet and spicy gochujang glaze.',
    image: 'https://images.unsplash.com/photo-1575932444877-5106bee2a599?w=800&q=80',
    prepTime: 30, cookTime: 45, totalTime: 75, servings: 4,
    difficulty: Difficulty.Medium,
    cuisine: 'Korean', category: 'Main Course',
    tags: ['chicken', 'korean', 'fried', 'spicy'],
    ingredients: [
      { name: 'Chicken wings', amount: '2', unit: 'lbs' },
      { name: 'Gochujang paste', amount: '3', unit: 'tbsp' },
      { name: 'Honey', amount: '3', unit: 'tbsp' },
    ],
    steps: [
      { number: 1, instruction: 'Coat chicken in flour-cornstarch mixture.' },
      { number: 2, instruction: 'Double fry at 325°F then 375°F.' },
      { number: 3, instruction: 'Toss in gochujang-honey sauce.' },
    ],
    nutrition: { calories: 680, protein: 42, carbs: 48, fat: 34, fiber: 2, sugar: 18 },
    rating: 4.9, reviewCount: 528,
  },
  {
    title: 'Japanese Miso Ramen',
    slug: 'japanese-miso-ramen',
    description: 'Rich miso-based broth with fresh ramen noodles, chashu pork, and soft-boiled egg.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80',
    prepTime: 30, cookTime: 180, totalTime: 210, servings: 4,
    difficulty: Difficulty.Hard,
    cuisine: 'Japanese', category: 'Soup',
    tags: ['ramen', 'japanese', 'soup', 'noodles'],
    ingredients: [
      { name: 'Fresh ramen noodles', amount: '400', unit: 'g' },
      { name: 'White miso paste', amount: '4', unit: 'tbsp' },
      { name: 'Chicken stock', amount: '6', unit: 'cups' },
    ],
    steps: [
      { number: 1, instruction: 'Prepare chashu pork by braising for 2-3 hours.' },
      { number: 2, instruction: 'Make miso broth with stock and miso paste.' },
      { number: 3, instruction: 'Assemble bowls with noodles, broth, and toppings.' },
    ],
    nutrition: { calories: 720, protein: 38, carbs: 64, fat: 36, fiber: 4, sugar: 8 },
    rating: 4.9, reviewCount: 612,
  },
  {
    title: 'Indian Butter Chicken',
    slug: 'indian-butter-chicken',
    description: 'Tender chicken in a velvety, mildly spiced tomato-butter sauce.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80',
    prepTime: 20, cookTime: 40, totalTime: 60, servings: 4,
    difficulty: Difficulty.Medium,
    cuisine: 'Indian', category: 'Main Course',
    tags: ['indian', 'chicken', 'curry', 'creamy'],
    ingredients: [
      { name: 'Chicken thighs', amount: '1.5', unit: 'lbs' },
      { name: 'Crushed tomatoes', amount: '400', unit: 'g' },
      { name: 'Heavy cream', amount: '1/2', unit: 'cup' },
      { name: 'Butter', amount: '4', unit: 'tbsp' },
    ],
    steps: [
      { number: 1, instruction: 'Marinate chicken in yogurt and spices.' },
      { number: 2, instruction: 'Grill chicken and prepare tomato sauce.' },
      { number: 3, instruction: 'Combine chicken with sauce and cream.' },
    ],
    nutrition: { calories: 560, protein: 38, carbs: 16, fat: 38, fiber: 3, sugar: 8 },
    rating: 4.9, reviewCount: 723,
  },
  {
    title: 'Thai Green Curry with Prawns',
    slug: 'thai-green-curry-with-prawns',
    description: 'Aromatic coconut-based green curry with succulent prawns and Thai basil.',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80',
    prepTime: 15, cookTime: 15, totalTime: 30, servings: 4,
    difficulty: Difficulty.Easy,
    cuisine: 'Thai', category: 'Main Course',
    tags: ['thai', 'curry', 'seafood', 'quick'],
    ingredients: [
      { name: 'Large prawns', amount: '500', unit: 'g' },
      { name: 'Green curry paste', amount: '3', unit: 'tbsp' },
      { name: 'Coconut milk', amount: '400', unit: 'ml' },
    ],
    steps: [
      { number: 1, instruction: 'Fry curry paste in coconut cream.' },
      { number: 2, instruction: 'Add remaining coconut milk and vegetables.' },
      { number: 3, instruction: 'Add prawns and cook until pink.' },
    ],
    nutrition: { calories: 420, protein: 32, carbs: 18, fat: 26, fiber: 3, sugar: 8 },
    rating: 4.8, reviewCount: 445,
  },
];

async function seed() {
  console.log('Seeding database...');

  // Clear existing data
  await prisma.review.deleteMany();
  await prisma.savedRecipe.deleteMany();
  await prisma.recipe.deleteMany();
  await prisma.user.deleteMany();

  const authorId = uuid();

  for (const recipe of recipesData) {
    await prisma.recipe.create({
      data: {
        ...recipe,
        authorId,
        ingredients: recipe.ingredients,
        steps: recipe.steps,
        nutrition: recipe.nutrition,
      },
    });
  }

  console.log(`Seeded ${recipesData.length} recipes`);
}

seed()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

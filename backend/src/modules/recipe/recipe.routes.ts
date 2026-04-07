import { Router } from 'express';
import { prisma } from '../../utils/prisma';
import { AppError } from '../../middleware/errorHandler';
import { authenticate, optionalAuth, AuthRequest } from '../../middleware/auth';
import { z } from 'zod';

export const recipeRouter = Router();

// GET /api/recipes - List recipes with pagination and filters
recipeRouter.get('/', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = Math.min(parseInt(req.query.limit as string) || 12, 50);
    const cuisine = req.query.cuisine as string;
    const category = req.query.category as string;
    const difficulty = req.query.difficulty as string;
    const sortBy = (req.query.sortBy as string) || 'rating';

    const where: Record<string, unknown> = {};
    if (cuisine) where.cuisine = cuisine;
    if (category) where.category = category;
    if (difficulty) where.difficulty = difficulty;

    const orderBy: Record<string, string> = {};
    switch (sortBy) {
      case 'newest': orderBy.createdAt = 'desc'; break;
      case 'quickest': orderBy.totalTime = 'asc'; break;
      default: orderBy.rating = 'desc';
    }

    const [recipes, total] = await Promise.all([
      prisma.recipe.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.recipe.count({ where }),
    ]);

    res.json({
      data: recipes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/recipes/featured - Featured recipes
recipeRouter.get('/featured', async (_req, res, next) => {
  try {
    const recipes = await prisma.recipe.findMany({
      where: { rating: { gte: 4.8 } },
      orderBy: { rating: 'desc' },
      take: 6,
    });
    res.json({ data: recipes });
  } catch (err) {
    next(err);
  }
});

// GET /api/recipes/:slug - Single recipe by slug
recipeRouter.get('/:slug', async (req, res, next) => {
  try {
    const recipe = await prisma.recipe.findUnique({
      where: { slug: req.params.slug },
      include: {
        reviews: {
          include: { user: { select: { id: true, name: true, avatar: true } } },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!recipe) throw new AppError('Recipe not found', 404);
    res.json({ data: recipe });
  } catch (err) {
    next(err);
  }
});

// POST /api/recipes/:id/save - Save/unsave recipe
recipeRouter.post('/:id/save', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.userId!;

    const existing = await prisma.savedRecipe.findUnique({
      where: { userId_recipeId: { userId, recipeId: id } },
    });

    if (existing) {
      await prisma.savedRecipe.delete({ where: { id: existing.id } });
      res.json({ saved: false });
    } else {
      await prisma.savedRecipe.create({ data: { userId, recipeId: id } });
      res.json({ saved: true });
    }
  } catch (err) {
    next(err);
  }
});

// POST /api/recipes/:id/review - Add review
const reviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

recipeRouter.post('/:id/review', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.userId!;
    const { rating, comment } = reviewSchema.parse(req.body);

    const review = await prisma.review.upsert({
      where: { userId_recipeId: { userId, recipeId: id } },
      update: { rating, comment },
      create: { userId, recipeId: id, rating, comment },
    });

    // Update recipe average rating
    const agg = await prisma.review.aggregate({
      where: { recipeId: id },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await prisma.recipe.update({
      where: { id },
      data: {
        rating: Math.round((agg._avg.rating || 0) * 10) / 10,
        reviewCount: agg._count.rating,
      },
    });

    res.json({ data: review });
  } catch (err) {
    next(err);
  }
});

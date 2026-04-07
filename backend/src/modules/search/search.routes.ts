import { Router } from 'express';
import { prisma } from '../../utils/prisma';

export const searchRouter = Router();

// GET /api/search?q=...&cuisine=...&difficulty=...&maxTime=...
searchRouter.get('/', async (req, res, next) => {
  try {
    const q = (req.query.q as string) || '';
    const cuisine = req.query.cuisine as string;
    const difficulty = req.query.difficulty as string;
    const maxTime = parseInt(req.query.maxTime as string) || 9999;
    const page = parseInt(req.query.page as string) || 1;
    const limit = Math.min(parseInt(req.query.limit as string) || 12, 50);

    const where: Record<string, unknown> = {};

    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
        { cuisine: { contains: q, mode: 'insensitive' } },
        { tags: { has: q.toLowerCase() } },
      ];
    }

    if (cuisine) where.cuisine = cuisine;
    if (difficulty) where.difficulty = difficulty;
    if (maxTime < 9999) where.totalTime = { lte: maxTime };

    const [recipes, total] = await Promise.all([
      prisma.recipe.findMany({
        where,
        orderBy: { rating: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.recipe.count({ where }),
    ]);

    res.json({
      data: recipes,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/search/suggestions?q=...
searchRouter.get('/suggestions', async (req, res, next) => {
  try {
    const q = (req.query.q as string) || '';
    if (q.length < 2) return res.json({ data: [] });

    const recipes = await prisma.recipe.findMany({
      where: {
        OR: [
          { title: { contains: q, mode: 'insensitive' } },
          { cuisine: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: { title: true, slug: true, cuisine: true, image: true },
      take: 5,
    });

    res.json({ data: recipes });
  } catch (err) {
    next(err);
  }
});

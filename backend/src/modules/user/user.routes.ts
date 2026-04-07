import { Router } from 'express';
import { prisma } from '../../utils/prisma';
import { authenticate, AuthRequest } from '../../middleware/auth';
import { AppError } from '../../middleware/errorHandler';

export const userRouter = Router();

// GET /api/users/me - Current user profile
userRouter.get('/me', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        createdAt: true,
        savedRecipes: {
          include: { recipe: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) throw new AppError('User not found', 404);
    res.json({ data: user });
  } catch (err) {
    next(err);
  }
});

// GET /api/users/me/saved - Saved recipes
userRouter.get('/me/saved', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const savedRecipes = await prisma.savedRecipe.findMany({
      where: { userId: req.userId },
      include: { recipe: true },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ data: savedRecipes.map((s) => s.recipe) });
  } catch (err) {
    next(err);
  }
});

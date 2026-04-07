import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../../config/database';
import { AppError } from '../../../common/middleware/error.middleware';

const signToken = (id: string, role: string, secret: string, expires: string) => {
  return jwt.sign({ id, role }, secret, { expiresIn: expires });
};

const createSendToken = async (user: any, statusCode: number, res: Response) => {
  const accessToken = signToken(
    user.id,
    user.role,
    process.env.JWT_ACCESS_SECRET || 'access_secret',
    process.env.JWT_ACCESS_EXPIRY || '15m'
  );

  const refreshToken = signToken(
    user.id,
    user.role,
    process.env.JWT_REFRESH_SECRET || 'refresh_secret',
    process.env.JWT_REFRESH_EXPIRY || '7d'
  );

  // Store refresh token in database
  await prisma.authToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    },
  });

  // Remove password from output
  user.password = undefined;

  res.status(statusCode).json({
    status: 'success',
    accessToken,
    refreshToken,
    data: { user },
  });
};

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return next(new AppError('User already exists with this email', 400));
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
      },
    });

    createSendToken(newUser, 201, res);
  } catch (err) {
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError('Please provide email and password', 400));
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return next(new AppError('Incorrect email or password', 401));
    }

    createSendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

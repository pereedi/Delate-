import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../../config/database';
import { AppError } from '../../../common/middleware/error.middleware';

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, description, priority, dueDate, isRecurring, cronExpr } = req.body;
    const userId = req.user!.id;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null,
        isRecurring,
        cronExpr,
        creatorId: userId,
      },
    });

    res.status(201).json({
      status: 'success',
      data: { task },
    });
  } catch (err) {
    next(err);
  }
};

export const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.id;
    const tasks = await prisma.task.findMany({
      where: { creatorId: userId },
      include: { delegations: true },
    });

    res.status(200).json({
      status: 'success',
      results: tasks.length,
      data: { tasks },
    });
  } catch (err) {
    next(err);
  }
};

export const delegateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { taskId, assigneeId, authorityLevel } = req.body;
    const userId = req.user!.id;

    // Check if task exists and user owns it
    const task = await prisma.task.findFirst({
      where: { id: taskId, creatorId: userId },
    });

    if (!task) {
      return next(new AppError('Task not found or you do not have permission', 404));
    }

    const delegation = await prisma.delegation.create({
      data: {
        taskId,
        assigneeId,
        delegatedById: userId,
        authorityLevel,
      },
    });

    // Create notification for assignee
    await prisma.notification.create({
      data: {
        userId: assigneeId,
        title: 'New Task Delegated',
        message: `You have been delegated the task: ${task.title}`,
        type: 'DELEGATION',
      },
    });

    res.status(201).json({
      status: 'success',
      data: { delegation },
    });
  } catch (err) {
    next(err);
  }
};

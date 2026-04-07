import { Router } from 'express';
import * as analyticsController from '../controllers/analytics.controller';
import { protect, restrictTo } from '../../../common/middleware/auth.middleware';

const router = Router();

router.use(protect);
router.use(restrictTo('ADMIN'));

router.get('/task-stats', analyticsController.getTaskStats);

export default router;

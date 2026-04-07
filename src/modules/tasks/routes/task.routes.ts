import { Router } from 'express';
import * as taskController from '../controllers/task.controller';
import { protect, restrictTo } from '../../../common/middleware/auth.middleware';

const router = Router();

// Protect all routes
router.use(protect);

router.post('/', taskController.createTask);
router.get('/', taskController.getTasks);
router.post('/delegate', restrictTo('USER', 'DELEGATE', 'ADMIN'), taskController.delegateTask);

export default router;

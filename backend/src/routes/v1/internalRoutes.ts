/**
 * @summary
 * Internal (authenticated) API routes for V1.
 * Handles authenticated endpoints.
 *
 * @module routes/v1/internalRoutes
 */

import { Router } from 'express';
import * as gradeController from '@/api/v1/internal/grade/controller';

const router = Router();

router.get('/grade', gradeController.listHandler);
router.post('/grade', gradeController.createHandler);
router.get('/grade/:id', gradeController.getHandler);
router.put('/grade/:id', gradeController.updateHandler);
router.delete('/grade/:id', gradeController.deleteHandler);

export default router;

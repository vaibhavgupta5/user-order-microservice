import express from 'express';
import * as ctrl from '../controllers/ordersController.js';

const router = express.Router();

router.post('/', ctrl.createOrder);
router.get('/:id', ctrl.getOrder);

export default router;

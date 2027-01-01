import { Router } from 'express';
import { createDebtController, getAllDebtsController, getDebtByIdController, updateDebtController, deleteDebtController } from '../controllers/debts.controller.js';

const router = Router();

router.get('/', getAllDebtsController);
router.get('/:id', getDebtByIdController);
router.put('/:id', updateDebtController);
router.delete('/:id', deleteDebtController);
router.post('/', createDebtController);

export default router;
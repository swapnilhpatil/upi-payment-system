import { Router } from 'express';
import protect from '../middleware/protect';
import { addMoney, payBill } from '../controllers/walletController';

const router: Router = Router();

router.post('/add-money', protect as any, addMoney as any);
router.post('/pay-bill', protect as any, payBill as any);

export default router;

import { Router } from 'express';
import protect from '../middleware/protect';
import { sendMoney, getTransactions } from '../controllers/transactionController';

const router: Router = Router();

router.post('/send', protect as any, sendMoney as any);
router.get('/history', protect as any, getTransactions as any); 

export default router;

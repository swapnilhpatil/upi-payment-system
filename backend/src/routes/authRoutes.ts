import { Router } from 'express';
import protect from '../middleware/protect';
import { registerUser, loginUser, setMPin, getUserProfile } from '../controllers/authController';

const router: Router = Router();

router.post('/register', registerUser as any);
router.post('/login', loginUser as any);
router.post('/set-mpin', protect as any, setMPin as any);
router.get('/profile', protect as any, getUserProfile as any);

export default router;

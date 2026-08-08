import {Router} from 'express';
import { requireAuth } from '../../../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, (req, res) => {
    res.status(200).json({ message: `Welcome to the dashboard, ${req.user.email}!` });
})

export default router;
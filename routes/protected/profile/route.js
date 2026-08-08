import { Router } from 'express';
import { requireAuth } from '../../../middleware/auth.js';

const router = Router();

// GET /protected/profile
router.get('/profile', requireAuth, (req, res) => {
    const { id, email, created_at } = req.user;

    res.status(200).json({ id, email, created_at });
});

export default router;


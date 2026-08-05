import { Router } from 'express';

const router = Router();

// GET /public
router.get('/info', (req, res) => {
    res.status(200).json({ message: 'Welcome stranger! This info is public.' });
});

export default router;
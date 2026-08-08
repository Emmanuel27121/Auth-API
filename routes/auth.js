import { Router } from "express";
import { supabase } from "../server.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

//POST /auth/signup
router.post("/signup", async (req, res) => {
    const { email, password } = req.body;


    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required." });
    }

    const { data, error}= await supabase.auth.signUp({ email, password });

    if (error) {
        return res.status(400).json({ error: error.message });
    }

    return res.status(201).json({user : data.user});
});


//POST /auth/login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required." });
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
        return res.status(401).json({ error: "Invalid email or password." });
    }

    return res.status(200).json({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
    });
})

// POST /auth/logout
router.post("/logout", requireAuth, async (req, res) => {
    const { error } = await supabase.auth.signOut();

    if (error) {
        return res.status(400).json({ error: "Failed to log out." });
    }

    return res.status(204).send();
})

export default router;
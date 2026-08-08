import express from "express";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import authRouter from './routes/auth.js';
import publicRoutes from './routes/public/info/route.js';
import protectedRoutes from './routes/protected/profile/route.js';
import dashboardRoutes from './routes/protected/dashboard/route.js';

dotenv.config();

const app = express();
app.use(express.json());

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("Supabase URL or Key is not defined in the environment variables.");
    process.exit(1);
}

export const supabase = createClient(supabaseUrl, supabaseKey);

app.use("/auth", authRouter);
app.use("/public", publicRoutes);
app.use("/protected", protectedRoutes);
app.use("/protected/dashboard", dashboardRoutes);
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
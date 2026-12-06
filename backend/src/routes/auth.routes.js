// api/auth
import { Router } from "express";

import { signup, login,logout, getMe } from "../controllers/auth.controllers.js";

import verify from "../middlewares/verify.middleware.js";

const router = Router();

// 1. signup
router.post('/signup', signup);

// 2. login
router.post('/login', login);

// 3. logout
router.post('/logout', verify, logout);

// 4. getMe
router.get('/getme', verify, getMe);

export default router;
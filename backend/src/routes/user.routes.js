import { Router } from "express";
import { login, logout, signup } from "../controllers/user.controller.js";
import { protect } from "../middlewares/middleware.js";

const router = Router();

router.route('/login').post(login);
router.route('/signup').post(signup);
router.route('/logout').post(logout);

router.get('/dashboard',protect,(req,res)=>{
    res.json({ msg: "Welcome to dashboard", user: req.user });
})

export default router;
import express from "express";
import { loginUser, logoutUser, registerUser } from "../controller/user.auth.controller.js";

const router = express.Router();


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", logoutUser);


export default router
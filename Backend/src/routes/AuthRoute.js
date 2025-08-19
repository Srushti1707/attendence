import express from 'express'
import {UserLogin,UserRegister} from '../controller/AuthController.js';


const authRouter=express.Router();

authRouter.post('/register',UserRegister);
authRouter.post('/login',UserLogin);

export default authRouter;
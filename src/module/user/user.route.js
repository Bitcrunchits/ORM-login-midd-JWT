import { Router } from "express";
import {register, login, findAll} from "./user.controller.js";
import { validate} from '../../middlewares/validator.middleware.js';
import { createUser, loginUser } from "./schema/user.schema.js";
import  authMiddleware from '../../middlewares/auth.middleware.js'

const userRouter = Router();

// Rutas distintas para cada acción
userRouter.post('/register', validate(createUser), register);
userRouter.post('/login', validate (loginUser), login);
userRouter.get('/users', authMiddleware, findAll);

export default userRouter;
import express from 'express';
import { envs } from './configuration/envs.js';
import userRouter from './module/user/user.route.js';

const app = express();

app.use(express.json());


app.use('/api/users', userRouter); 

app.set('port', envs.PORT || 3001);

export default app;
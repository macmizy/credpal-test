import express from 'express';
import { register, login } from './controller/auth.controller';
import { validateRequest } from '../../common/validation/validate.middleware';
import { registerSchema, loginSchema } from '../../common/validation/auth.validation';

const router = express.Router();

router.post('/register', validateRequest(registerSchema), register);
router.post('/login', validateRequest(loginSchema), login);

export default router;

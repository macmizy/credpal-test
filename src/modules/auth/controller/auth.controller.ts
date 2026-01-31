import { Request, Response, NextFunction } from 'express';
import { registerUser, loginUser } from '../service/auth.service';
import { successResponse, errorResponse } from '../../../common/responses';
import { BadRequestError, UnauthorizedError } from '../../../common/errors';
import { validateRequest } from '../../../common/validation/validate.middleware';
import { registerSchema, loginSchema } from '../../../common/validation/auth.validation';

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    const result = await registerUser(email, password);
    return successResponse(res, 'User registered', result, 201);
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    return successResponse(res, 'Login successful', result);
  } catch (err) {
    next(err);
  }
}

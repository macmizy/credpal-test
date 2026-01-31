
import jwt from 'jsonwebtoken';
import { config } from '../../config/index';
import { UnauthorizedError } from '../errors';
import type { Request, Response, NextFunction } from 'express';
import { errorResponse } from '../responses';

export function auth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers['authorization'] as string | undefined;
  if (!header) return next(new UnauthorizedError('No token provided'));
  const token = header.split(' ')[1];
  if (!token) return next(new UnauthorizedError('Invalid token format'));
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    (req as any).user = decoded;
    next();
  } catch (err) {
    return next(new UnauthorizedError('Invalid token'));
  }
}


export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
	if (err.status && err.code) {
		return errorResponse(res, err.message, err.code, err.status);
	}
	// Handle Mongoose invalid ObjectId
	if (err.name === 'CastError') {
		return errorResponse(res, 'Invalid resource identifier', 'INVALID_OBJECT_ID', 400);
	}
	// Handle duplicate key error
	if (err.code === 11000) {
		return errorResponse(res, 'Duplicate key error', 'DUPLICATE_KEY', 409);
	}
	// Hide stack in production
	const error = process.env.NODE_ENV === 'production' ? undefined : err.stack;
	return errorResponse(res, 'Internal server error', error, 500);
}

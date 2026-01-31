import { Request, Response, NextFunction } from 'express';
import { createWallet, getWallets, getWalletById, updateWallet, deleteWallet } from '../service/wallet.service';
import { successResponse, errorResponse } from '../../../common/responses';
import { BadRequestError, NotFoundError } from '../../../common/errors';
import { validateRequest } from '../../../common/validation/validate.middleware';
import { createWalletSchema, updateWalletSchema } from '../../../common/validation/wallet.validation';

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const { currency } = req.body;
    if (!req.user) return errorResponse(res, 'Unauthorized', 'No user in request', 401);
    const wallet = await createWallet(req.user.id, currency);
    return successResponse(res, 'Wallet created successfully', wallet, 201);
  } catch (err: any) {
    return errorResponse(res, err.message || 'Failed to create wallet', String(err.message || 'Failed to create wallet'), 400);
  }
}

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) return errorResponse(res, 'Unauthorized', 'No user in request', 401);
    const wallets = await getWallets(req.user.id);
    return successResponse(res, 'Wallets fetched', wallets);
  } catch (err: any) {
    return errorResponse(res, err.message || 'Failed to fetch wallets', String(err.message || 'Failed to fetch wallets'), 400);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) return errorResponse(res, 'Unauthorized', 'No user in request', 401);
    const walletId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const wallet = await getWalletById(req.user.id, String(walletId));
    return successResponse(res, 'Wallet fetched', wallet);
  } catch (err: any) {
    return errorResponse(res, err.message || 'Wallet not found', String(err.message || 'Wallet not found'), 404);
  }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const { status } = req.body;
    if (!req.user) return errorResponse(res, 'Unauthorized', 'No user in request', 401);
    const walletId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const wallet = await updateWallet(
      req.user.id,
      String(walletId),
      status as 'active' | 'suspended'
    );
    return successResponse(res, 'Wallet updated', wallet);
  } catch (err: any) {
    return errorResponse(res, err.message || 'Failed to update wallet', String(err.message || 'Failed to update wallet'), 400);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) return errorResponse(res, 'Unauthorized', 'No user in request', 401);
    const walletId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    await deleteWallet(req.user.id, String(walletId));
    return successResponse(res, 'Wallet deleted');
  } catch (err: any) {
    return errorResponse(res, err.message || 'Failed to delete wallet', String(err.message || 'Failed to delete wallet'), 400);
  }
}

import express from 'express';
import { auth } from '../../common/middlewares';
import { validateRequest } from '../../common/validation/validate.middleware';
import { createWalletSchema, updateWalletSchema } from '../../common/validation/wallet.validation';

const router = express.Router();



import { create, getAll, getById, update, remove } from './controller/wallet.controller';

router.post('/', auth, validateRequest(createWalletSchema), create);
router.get('/', auth, getAll);
router.get('/:id', auth, getById);
router.put('/:id', auth, validateRequest(updateWalletSchema), update);
router.delete('/:id', auth, remove);

export default router;

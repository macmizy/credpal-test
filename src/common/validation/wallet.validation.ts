import { z } from 'zod';

export const createWalletSchema = z.object({
  currency: z.string().min(3, 'Currency must be at least 3 characters').max(3, 'Currency must be exactly 3 characters').transform(val => val.toUpperCase())
});

export const updateWalletSchema = z.object({
  status: z.enum(['active', 'suspended'])
});

export type CreateWalletInput = z.infer<typeof createWalletSchema>;
export type UpdateWalletInput = z.infer<typeof updateWalletSchema>;

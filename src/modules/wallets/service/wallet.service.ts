import Wallet, { IWallet } from '../model/wallet.model';

export async function createWallet(userId: string, currency: string) {
  const wallet = new Wallet({ userId, currency });
  await wallet.save();
  return wallet;
}

export async function getWallets(userId: string) {
  return Wallet.find({ userId });
}

export async function getWalletById(userId: string, walletId: string) {
  const wallet = await Wallet.findById(walletId);
  if (!wallet || wallet.userId.toString() !== userId) throw new Error('Wallet not found');
  return wallet;
}

export async function updateWallet(userId: string, walletId: string, status: 'active' | 'suspended') {
  const wallet = await Wallet.findById(walletId);
  if (!wallet || wallet.userId.toString() !== userId) throw new Error('Wallet not found');
  wallet.status = status;
  await wallet.save();
  return wallet;
}

export async function deleteWallet(userId: string, walletId: string) {
  const wallet = await Wallet.findById(walletId);
  if (!wallet || wallet.userId.toString() !== userId) throw new Error('Wallet not found');
  await wallet.deleteOne();
  return wallet;
}

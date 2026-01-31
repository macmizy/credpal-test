import mongoose, { Schema, Document } from 'mongoose';

export interface IWallet extends Document {
  userId: mongoose.Types.ObjectId;
  balance: number;
  currency: string;
  status: 'active' | 'suspended';
  createdAt: Date;
}

const walletSchema = new Schema<IWallet>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  balance: { type: Number, default: 0 },
  currency: { type: String, required: true },
  status: { type: String, enum: ['active', 'suspended'], default: 'active' },
}, { timestamps: { createdAt: true, updatedAt: true } });

export default mongoose.models.Wallet || mongoose.model<IWallet>('Wallet', walletSchema);

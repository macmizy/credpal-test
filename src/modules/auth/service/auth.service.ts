import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { config } from '../../../config';
import User, { IUser } from '../model/user.model';

export async function registerUser(email: string, password: string) {
  const exists = await User.findOne({ email });
  if (exists) throw new Error('Email already registered');
  const user = new User({ email, password });
  await user.save();
  return { email: user.email, id: user._id };
}

export async function loginUser(email: string, password: string) {
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Invalid credentials');
  const token = jwt.sign({ id: user._id, email: user.email }, config.jwtSecret, { expiresIn: '1d' });
  return { token };
}

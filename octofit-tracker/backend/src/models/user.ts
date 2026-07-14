import mongoose, { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, default: 'member' },
    fitnessLevel: { type: String, default: 'intermediate' },
  },
  { timestamps: true },
);

export const User = model('User', userSchema);
export default User;

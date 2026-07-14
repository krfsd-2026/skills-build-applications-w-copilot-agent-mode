import mongoose, { Schema, model } from 'mongoose';

const teamSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    members: [{ type: mongoose.Types.ObjectId, ref: 'User' }],
    goal: { type: String, default: 'Build consistency' },
  },
  { timestamps: true },
);

export const Team = model('Team', teamSchema);
export default Team;

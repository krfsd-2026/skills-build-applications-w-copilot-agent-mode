import { Schema, model } from 'mongoose';

const workoutSchema = new Schema(
  {
    title: { type: String, required: true },
    duration: { type: String, required: true },
    focus: { type: String, required: true },
    difficulty: { type: String, default: 'moderate' },
  },
  { timestamps: true },
);

export const Workout = model('Workout', workoutSchema);
export default Workout;

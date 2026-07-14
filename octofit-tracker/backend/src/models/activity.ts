import { Schema, model } from 'mongoose';

const activitySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true },
    duration: { type: String, required: true },
    distance: { type: String, default: null },
    notes: { type: String, default: '' },
  },
  { timestamps: true },
);

export const Activity = model('Activity', activitySchema);
export default Activity;

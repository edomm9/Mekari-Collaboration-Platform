import mongoose, { Schema, Document } from 'mongoose';

export interface IThread extends Document {
  title: string;
  description: string;
  authorId: mongoose.Types.ObjectId;
  tags: mongoose.Types.ObjectId[];
  isSolved: boolean;
  expertId?: mongoose.Types.ObjectId;
  channelId: mongoose.Types.ObjectId;
  meetLink?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ThreadSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: Schema.Types.ObjectId, ref: 'ExpertiseTag' }],
  isSolved: { type: Boolean, default: false },
  expertId: { type: Schema.Types.ObjectId, ref: 'User' },
  channelId: { type: Schema.Types.ObjectId, ref: 'Channel', required: true },
  meetLink: { type: String }
}, { timestamps: true });

ThreadSchema.index({ tags: 1 });
ThreadSchema.index({ isSolved: 1 });

export default mongoose.model<IThread>('Thread', ThreadSchema);

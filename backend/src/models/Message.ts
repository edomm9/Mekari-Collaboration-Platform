import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  threadId: mongoose.Types.ObjectId;
  senderId: mongoose.Types.ObjectId;
  content: string;
  type: 'text' | 'code' | 'image';
  metadata?: any;
  createdAt: Date;
}

const MessageSchema: Schema = new Schema({
  threadId: { type: Schema.Types.ObjectId, ref: 'Thread', required: true },
  senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  type: { type: String, enum: ['text', 'code', 'image'], default: 'text' },
  metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });

MessageSchema.index({ threadId: 1, createdAt: 1 });

export default mongoose.model<IMessage>('Message', MessageSchema);

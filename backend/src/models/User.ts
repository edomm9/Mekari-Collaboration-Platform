import mongoose, { Schema, Document } from 'mongoose';
import { UserStatus } from '../../../shared/types.js';

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  name: string;
  avatar?: string;
  expertiseTags: mongoose.Types.ObjectId[];
  reputation: number;
  points: number;
  status: UserStatus;
  bio?: string;
  googleId?: string;
  githubId?: string;
  responseTime: number; // Average response time in seconds
  totalResponses: number;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  name: { type: String, required: true },
  avatar: { type: String },
  expertiseTags: [{ type: Schema.Types.ObjectId, ref: 'ExpertiseTag' }],
  reputation: { type: Number, default: 0 },
  points: { type: Number, default: 0 },
  status: { type: String, enum: Object.values(UserStatus), default: UserStatus.OFFLINE },
  bio: { type: String },
  googleId: { type: String },
  githubId: { type: String },
  responseTime: { type: Number, default: 0 },
  totalResponses: { type: Number, default: 0 }
}, { timestamps: true });

UserSchema.index({ expertiseTags: 1 });
UserSchema.index({ reputation: -1 });

export default mongoose.model<IUser>('User', UserSchema);

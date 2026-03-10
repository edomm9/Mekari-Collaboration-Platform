import mongoose, { Schema, Document } from 'mongoose';

export interface ISolvedIssue extends Document {
  threadId: mongoose.Types.ObjectId;
  summary: string;
  tags: mongoose.Types.ObjectId[];
  solution: string;
  createdAt: Date;
}

const SolvedIssueSchema: Schema = new Schema({
  threadId: { type: Schema.Types.ObjectId, ref: 'Thread', required: true },
  summary: { type: String, required: true },
  tags: [{ type: Schema.Types.ObjectId, ref: 'ExpertiseTag' }],
  solution: { type: String, required: true }
}, { timestamps: true });

SolvedIssueSchema.index({ tags: 1 });
SolvedIssueSchema.index({ summary: 'text', solution: 'text' });

export default mongoose.model<ISolvedIssue>('SolvedIssue', SolvedIssueSchema);

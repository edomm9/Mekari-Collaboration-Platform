import mongoose, { Schema, Document } from 'mongoose';

export interface IExpertiseTag extends Document {
  name: string;
  slug: string;
  description?: string;
}

const ExpertiseTagSchema: Schema = new Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String }
});

export default mongoose.model<IExpertiseTag>('ExpertiseTag', ExpertiseTagSchema);

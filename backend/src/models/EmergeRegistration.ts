import mongoose, { Schema, Document } from 'mongoose';

export interface IEmergeRegistration extends Document {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  rollNumber?: string;
  yearOfStudy: string;
  branch: string;
  selectedTrack: string;
  transactionId: string;
  passId: string;
  createdAt: Date;
}

const EmergeRegistrationSchema: Schema = new Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  college: { type: String, required: true, trim: true },
  rollNumber: { type: String, default: '', trim: true },
  yearOfStudy: { type: String, required: true, trim: true },
  branch: { type: String, required: true, trim: true },
  selectedTrack: { type: String, required: true, trim: true },
  transactionId: { type: String, required: true, trim: true },
  passId: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IEmergeRegistration>(
  'EmergeRegistration',
  EmergeRegistrationSchema
);

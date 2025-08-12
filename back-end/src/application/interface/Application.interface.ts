import { Document, Types } from 'mongoose';
export interface IApplication extends Document {
  readonly appliedAt: Date;
readonly condidateId:Types.ObjectId
}
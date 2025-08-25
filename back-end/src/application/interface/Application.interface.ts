import { Document, Types } from 'mongoose';

export interface IApplication extends Document {
  readonly appliedAt: Date;
  readonly condidateId: Types.ObjectId;
  readonly jobOfferId: Types.ObjectId;
  status: 'pending' | 'accepted' | 'refused';
  cv?: string;
  email : string;
  phone:string;
}

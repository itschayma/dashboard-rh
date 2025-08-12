import { Document, Types } from 'mongoose';
export interface IJobOffer extends Document {
  readonly title: string;
  readonly discription: string;
  readonly createdAt: Date;
  readonly createdBy: string;
   userId:Types.ObjectId
}
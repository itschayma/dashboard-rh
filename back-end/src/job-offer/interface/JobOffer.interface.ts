import { Document, Types } from 'mongoose';
export interface IJobOffer extends Document {
  readonly title: string;
  readonly location: string;
  readonly company: string;
  readonly salary: number;
  readonly discription: string;
  readonly createdAt: Date;
  readonly createdBy: string;
   userId:Types.ObjectId
}
import { Document, Types } from 'mongoose';
export interface ICondidate extends Document {

  readonly cv : string;
  readonly role : string;
  ApplicationId : Types.ObjectId[]
}
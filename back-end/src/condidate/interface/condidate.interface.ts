import { Document, Types } from 'mongoose';
export interface ICondidate extends Document {

  readonly firstName : string;
  readonly lastname :string
  readonly phone : string ;
  readonly cv : string;
  readonly role : string;
  ApplicationId : Types.ObjectId[]
}
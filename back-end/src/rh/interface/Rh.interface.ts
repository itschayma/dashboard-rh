import { Document } from 'mongoose';
export interface IRh extends Document {
  readonly role : string
  readonly code : string
}
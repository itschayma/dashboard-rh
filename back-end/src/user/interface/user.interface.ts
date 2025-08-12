import { Document, Types } from 'mongoose';
export interface IUser extends Document {
   _id: string;
   email: string;
  readonly password: string;
  readonly role: 'condidat' | 'rh';
  readonly  code : string;
  readonly verify : boolean;
   jobOfferId : Types.ObjectId[] ;
   refreshToken? : string | null;
    resetToken?: string;
}

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';
import * as argon2 from "argon2";

@Schema({discriminatorKey:"role"})
export class User extends Document {
  @Prop()
  email: string;
  @Prop()
  password: string;
  @Prop({ enum: ['condidat', 'rh'] })
  role?: 'condidat' | 'rh';
  @Prop()
   code : string;
   
  @Prop({ default: false })
  verify?: boolean;

  @Prop({
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'jobOffer' }],
      default: [],
    })
   jobOfferId : Types.ObjectId[] 
@Prop({ type: String, required: false, default: null })
refreshToken?: string | null;

  @Prop({ type: String, required: false, default: null })
resetToken?: string | null;

}
export const UserSchema = SchemaFactory.createForClass(User).pre("save", async function (next) {
  if (this.isModified('password') && this.password) {
    this.password = await argon2.hash(this.password);
  }
  next();
});

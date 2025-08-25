import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as argon2 from 'argon2';

@Schema({ discriminatorKey: "role" })
export class User extends Document {
  @Prop({ required: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ enum: ['condidate','rh'], default: 'condidate' })
  role: string;

  @Prop()
  firstName?: string;

  @Prop()
  lastName?: string;

  @Prop({ default: false })
  verify?: boolean;

  @Prop({ type: String, required: false, default: null })
  refreshToken?: string;

  @Prop({ type: String, required: false, default: null })
  verificationCode?: string | null;
}

export const UserSchema = SchemaFactory.createForClass(User).pre('save', async function(next) {
  if (this.isModified('password') && this.password) {
    this.password = await argon2.hash(this.password);
  }
  next();
});

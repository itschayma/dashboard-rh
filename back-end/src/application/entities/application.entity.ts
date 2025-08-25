import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema()
export class Application extends Document {
  @Prop({ default: () => new Date() })
  appliedAt: Date;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true })
  condidateId: Types.ObjectId;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'jobOffer', required: true })
  jobOfferId: Types.ObjectId;

  @Prop({ type: String, enum: ['pending', 'accepted', 'refused'], default: 'pending' })
  status: 'pending' | 'accepted' | 'refused';

  @Prop()
  cv?: string;
   @Prop()
  email: string;

  @Prop()
  phone: string;  
}

export const ApplicationSchema = SchemaFactory.createForClass(Application);




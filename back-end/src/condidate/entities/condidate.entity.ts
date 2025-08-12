import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema()
export class Condidate extends Document {
  @Prop({ required: false })
  cv?: string;


  @Prop({
    type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Application' }],
    default: [],
  })
  ApplicationId: Types.ObjectId[];
}

export const CondidateSchema = SchemaFactory.createForClass(Condidate);

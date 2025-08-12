import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema()
export class JobOffer extends Document {
  @Prop()
  title: string;
  @Prop()
  description: string;
  @Prop()
  createdAt : Date;
  @Prop()
  createdBy: string ;
   @Prop({type:mongoose.Schema.Types.ObjectId , ref:"user"})
   userId:Types.ObjectId
}
export const JobOfferSchema = SchemaFactory.createForClass(JobOffer)
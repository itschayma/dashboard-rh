import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema()
export class JobOffer extends Document {
  @Prop()
  title: string;
    @Prop()
  location: string;

  @Prop()
  company: string;

  @Prop()
  salary: number;

  @Prop()
  description: string;

  @Prop()
  createdAt : Date;

  @Prop()
  createdBy: string ; 

  @Prop()
  expireIn : Date
  
  @Prop()
  skills : string

   @Prop({type:mongoose.Schema.Types.ObjectId , ref:"user"})
   userId:Types.ObjectId
}
export const JobOfferSchema = SchemaFactory.createForClass(JobOffer)
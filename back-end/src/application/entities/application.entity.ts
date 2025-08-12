import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document, Types } from 'mongoose';

@Schema()
export class Application extends Document {
  @Prop()
  appliedAt: Date;
  @Prop({type:mongoose.Schema.Types.ObjectId , ref:"condidate"})
  condidateId:Types.ObjectId

}
export const ApplicationSchema = SchemaFactory.createForClass(Application)

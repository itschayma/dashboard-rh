import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Rh extends Document {
role : string ;
 code : string
}
export const RhSchema = SchemaFactory.createForClass(Rh)
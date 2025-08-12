import { PartialType } from '@nestjs/mapped-types';
import { CreateCondidateDto } from './create-condidate.dto';

export class UpdateCondidateDto extends PartialType(CreateCondidateDto) {}

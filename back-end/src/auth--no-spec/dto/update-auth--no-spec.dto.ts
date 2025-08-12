import { PartialType } from '@nestjs/swagger';
import { CreateAuthNoSpecDto } from './create-auth--no-spec.dto';

export class UpdateAuthNoSpecDto extends PartialType(CreateAuthNoSpecDto) {}

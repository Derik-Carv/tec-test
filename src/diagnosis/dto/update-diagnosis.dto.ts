import { PartialType } from '@nestjs/mapped-types';
import { CreateDiagnosisDto } from './create-diagnosis.dto.js';

export class UpdateDiagnosisDto extends PartialType(CreateDiagnosisDto) {}

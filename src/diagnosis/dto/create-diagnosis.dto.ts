import { Degree, Illnesses } from 'prisma/generated/enums.js';

export class CreateDiagnosisDto {
  illness: Illnesses;
  degree: Degree;
  valid: boolean;
}

import { Genders } from '../../../prisma/generated/client.js';

export class CreateClientDto {
  name: string;
  dataOfBirth: string;
  gender: Genders;
}

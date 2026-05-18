import { Inject, Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto.js';
import { UpdateClientDto } from './dto/update-client.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { init } from './dto/initialize-cliet.dto.js';
import { Genders } from 'prisma/generated/enums.js';

@Injectable()
export class ClientsService extends PrismaService {
  @Inject()
  private readonly database: PrismaService;

  async create(createClientDto: CreateClientDto) {
    return await this.database.clients.create({ data: createClientDto });
  }

  async initialClients() {
    const validate = await this.database.clients.findMany();

    // Se o tamanho for igual a 0, significa que o banco está zerado
    if (validate.length != 0) {
      return { message: 'database have dates' };
    }

    init.map((item) =>
      this.clients.create({
        data: {
          name: item.name,
          dataOfBirth: item.dataOfBirth,
          gender: <Genders>item.gender,
        },
      }),
    );

    this.database.initialDatabase.create({ data: { initialize: true } });
    return { message: 'Sucess! Database initialize!' };
  }

  async findAll() {
    return await this.database.clients.findMany();
  }

  async findOne(id: string) {
    return await this.database.clients.findUnique({ where: { id: id } });
  }

  async update(id: string, updateClientDto: UpdateClientDto) {
    return await this.database.clients.update({
      where: { id: id },
      data: updateClientDto,
    });
  }

  async remove(id: string) {
    return await this.database.clients.delete({ where: { id: id } });
  }
}

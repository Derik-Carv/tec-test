import { Inject, Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto.js';
import { UpdateClientDto } from './dto/update-client.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ClientsService extends PrismaService {
  @Inject()
  private readonly database: PrismaService;

  async create(createClientDto: CreateClientDto) {
    return await this.database.clients.create({ data: createClientDto });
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

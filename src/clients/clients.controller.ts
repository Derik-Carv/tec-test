import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ClientsService } from './clients.service.js';
import { CreateClientDto } from './dto/create-client.dto.js';
import { UpdateClientDto } from './dto/update-client.dto.js';

@Controller('clients')
export class ClientsController {
  constructor(private readonly database: ClientsService) {}

  @Post()
  create(@Body() createClientDto: CreateClientDto) {
    return this.database.create(createClientDto);
  }

  @Post('initialize')
  initialize() {
    return this.database.initialClients();
  }

  @Get()
  findAll() {
    return this.database.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.database.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClientDto: UpdateClientDto) {
    console.log(Body());
    return this.database.update(id, updateClientDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.database.remove(id);
  }
}

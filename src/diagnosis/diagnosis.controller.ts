import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { DiagnosisService } from './diagnosis.service.js';
import { CreateDiagnosisDto } from './dto/create-diagnosis.dto.js';
import { UpdateDiagnosisDto } from './dto/update-diagnosis.dto.js';

@Controller('diagnosis')
export class DiagnosisController {
  constructor(private readonly diagnosisService: DiagnosisService) {}

  @Post('client/:id')
  async create(
    @Param('id') idClient: string,
    @Body()
    createDiagnosisDto: CreateDiagnosisDto[],
  ) {
    return await this.diagnosisService.create(createDiagnosisDto, idClient);
  }

  @Get()
  findAll() {
    return this.diagnosisService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.diagnosisService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateDiagnosisDto: UpdateDiagnosisDto,
  ) {
    return this.diagnosisService.update(id, updateDiagnosisDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.diagnosisService.remove(id);
  }

  @Get('health/atrisk')
  async atrisk() {
    return await this.diagnosisService.moreRisk();
  }
}

import { Module } from '@nestjs/common';
import { DiagnosisService } from './diagnosis.service.js';
import { DiagnosisController } from './diagnosis.controller.js';
import { RiskService } from '../risk/risk.service.js';

@Module({
  controllers: [DiagnosisController],
  providers: [DiagnosisService, RiskService],
})
export class DiagnosisModule {}

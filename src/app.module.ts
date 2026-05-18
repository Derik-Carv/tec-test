import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ClientsModule } from './clients/clients.module.js';
import { DiagnosisModule } from './diagnosis/diagnosis.module.js';
import { RiskService } from './risk/risk.service.js';

@Module({
  imports: [PrismaModule, ClientsModule, DiagnosisModule],
  providers: [PrismaService, RiskService],
})
export class AppModule {}

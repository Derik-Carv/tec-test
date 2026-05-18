import { Injectable } from '@nestjs/common';
import { CreateDiagnosisDto } from './dto/create-diagnosis.dto.js';
import { UpdateDiagnosisDto } from './dto/update-diagnosis.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { RiskService } from '../risk/risk.service.js';

@Injectable()
export class DiagnosisService {
  constructor(
    private readonly database: PrismaService,
    private readonly risk: RiskService,
  ) {}
  async create(createDiagnosisDto: CreateDiagnosisDto[], idClient: string) {
    const newDiagnosis = await this.database.diagnosis.create({
      data: { clientId: idClient },
    });

    const createPromises = createDiagnosisDto.map((item) => {
      return this.database.diagnosisIllness.create({
        data: {
          diagnosisId: newDiagnosis.id,
          illness: item.illness,
          degree: item.degree,
        },
      });
    });

    await this.database.clients.update({
      where: { id: newDiagnosis.clientId },
      data: { lastDiagnosisId: newDiagnosis.id },
    });

    await Promise.all(createPromises);

    return newDiagnosis.id;
  }

  async findAll() {
    const diagnosisExist = await this.database.diagnosis.findMany();
    if (!diagnosisExist) return { error: 'not found findAll' };

    return diagnosisExist;
  }

  async findOne(id: string) {
    const diagnoseFind = await this.database.diagnosis.findUnique({
      where: { id: id },
    });
    if (!diagnoseFind) return { error: 'not found findOne' };
    const result = {
      ...(await this.database.diagnosisIllness.findMany({
        where: { diagnosisId: id },
      })),
    };

    return result;
  }

  async update(id: string, updateDiagnosisDto: UpdateDiagnosisDto) {
    const diagnosisExist = await this.database.diagnosis.findUnique({
      where: { id },
    });
    if (!diagnosisExist) return 'not found!';

    const newDiagnosis = await this.database.diagnosis.update({
      where: { id: id },
      data: updateDiagnosisDto,
    });

    await this.database.diagnosisIllness.updateMany({
      where: { diagnosisId: diagnosisExist.id },
      data: updateDiagnosisDto,
    });

    return newDiagnosis;
  }

  async remove(id: string) {
    await this.database.diagnosisIllness.deleteMany({
      where: { diagnosisId: id },
    });
    return await this.database.diagnosis.delete({ where: { id: id } });
  }

  async moreRisk() {
    const all = await this.findAll();

    if ('error' in all) return { error: 'error get morerisk!' };

    const ids = all.map((diagnosis) => diagnosis.id);

    const diagnoseFind = await Promise.all(
      ids.map((item) =>
        this.database.diagnosisIllness.findMany({
          where: { diagnosisId: item },
        }),
      ),
    );

    const resultFind = diagnoseFind.filter((item) => item.length > 0);

    const diagnosisWithRisk = resultFind.map((item) => {
      const diagnosisId = item[0].diagnosisId;
      const totalRisk = this.risk.calculateRisk(item);

      return {
        diagnosisId,
        totalRisk,
        item,
      };
    });

    const ordernate = diagnosisWithRisk.sort(
      (a, b) => b.totalRisk - a.totalRisk,
    );
    const top10 = ordernate.slice(0, 10);
    return top10;
  }
}

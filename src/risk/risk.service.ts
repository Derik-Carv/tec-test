import { Injectable } from '@nestjs/common';

@Injectable()
export class RiskService {
  calculateRisk(illnesses: any[]): number {
    if (!illnesses || illnesses.length === 0) {
      return 0;
    }
    const sd: number = illnesses.reduce((sum, item) => {
      if (item.degree === 'DEGREE1') return sum + 1;
      if (item.degree === 'DEGREE2') return sum + 2;
      return sum;
    }, 0);

    const totalRisk = (1 / (1 + Math.exp(-(-2.8 + sd)))) * 100;

    return totalRisk;
  }
}

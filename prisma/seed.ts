import { PrismaClient } from './generated/client.js';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { init } from '../src/clients/dto/initialize-cliet.dto.js';

const db = process.env.DATABASE_URL || 'file:./dev.db';
const adapter = new PrismaBetterSqlite3({ url: db });
const prisma = new PrismaClient({ adapter });

// Map names to their deterministic set of diagnoses & illnesses
const clientDiagnosesMap: {
  [name: string]: {
    valid?: boolean;
    illnesses: { illness: string; degree: string }[];
  }[];
} = {
  'Lucas Alencar': [
    {
      illnesses: [{ illness: 'ASTHMA', degree: 'DEGREE1' }]
    },
    {
      illnesses: [
        { illness: 'ASTHMA', degree: 'DEGREE2' },
        { illness: 'BRONCHITIS', degree: 'DEGREE1' }
      ]
    }
  ],
  'Mariana Souza': [
    {
      illnesses: [
        { illness: 'DIABETES_MELLITUS', degree: 'DEGREE1' },
        { illness: 'HYPERTENSION', degree: 'DEGREE1' }
      ]
    }
  ],
  'Carlos Eduardo Lima': [], // Healthy
  'Beatriz Mendes': [
    {
      illnesses: [{ illness: 'PNEUMONIA', degree: 'DEGREE2' }]
    }
  ],
  'Rodrigo Faro': [
    {
      illnesses: [{ illness: 'HEART_FAILURE', degree: 'DEGREE1' }]
    }
  ],
  'Amanda Rocha': [
    {
      illnesses: [{ illness: 'AIDS', degree: 'DEGREE1' }]
    }
  ],
  'Felipe Neto': [
    {
      illnesses: [{ illness: 'BRONCHITIS', degree: 'DEGREE1' }]
    },
    {
      illnesses: [
        { illness: 'BRONCHITIS', degree: 'DEGREE2' },
        { illness: 'EMPHYSEMA', degree: 'DEGREE1' }
      ]
    }
  ],
  'Camila Queiroz': [], // Healthy
  'Gustavo Santos': [
    {
      illnesses: [{ illness: 'KIDNEY_FAILURE', degree: 'DEGREE2' }]
    }
  ],
  'Isabela Freitas': [
    {
      illnesses: [{ illness: 'STOMACH_CANCER', degree: 'DEGREE1' }]
    }
  ],
  'Thiago Silva': [], // Healthy
  'Fernanda Montenegro': [
    {
      illnesses: [{ illness: 'HYPERTENSION', degree: 'DEGREE1' }]
    },
    {
      illnesses: [
        { illness: 'HYPERTENSION', degree: 'DEGREE2' },
        { illness: 'CARDIOMYOPATHY', degree: 'DEGREE1' }
      ]
    }
  ],
  'Bruno Gagliasso': [
    {
      illnesses: [{ illness: 'COLON_CANCER', degree: 'DEGREE2' }]
    }
  ],
  'Juliana Paes': [
    {
      illnesses: [{ illness: 'LIVER_CANCER', degree: 'DEGREE1' }]
    }
  ],
  'Gabriel Barbosa': [
    {
      illnesses: [{ illness: 'SEPTICEMIA', degree: 'DEGREE2' }]
    }
  ]
};

async function main() {
  console.log('Clearing database tables...');
  await prisma.diagnosisIllness.deleteMany();
  await prisma.diagnosis.deleteMany();
  await prisma.clients.deleteMany();
  await prisma.initialDatabase.deleteMany();

  console.log('Seeding clients, diagnoses, and illnesses...');

  for (const item of init) {
    const diagnosesConfig = clientDiagnosesMap[item.name] || [];

    // Create client along with all their diagnoses & illnesses using nested write
    const createdClient = await prisma.clients.create({
      data: {
        name: item.name,
        dataOfBirth: item.dataOfBirth,
        gender: item.gender as any,
        allDiagnosis: {
          create: diagnosesConfig.map((diag) => ({
            valid: diag.valid ?? true,
            illnesses: {
              create: diag.illnesses.map((ill) => ({
                illness: ill.illness as any,
                degree: ill.degree as any,
              }))
            }
          }))
        }
      },
      include: {
        allDiagnosis: true
      }
    });

    // If client has diagnoses, update them to point to the latest one
    if (createdClient.allDiagnosis && createdClient.allDiagnosis.length > 0) {
      const lastDiag = createdClient.allDiagnosis[createdClient.allDiagnosis.length - 1];
      await prisma.clients.update({
        where: { id: createdClient.id },
        data: {
          lastDiagnosisId: lastDiag.id
        }
      });
    }
  }

  await prisma.initialDatabase.create({ data: { initialize: true } });
  console.log('Database successfully seeded with full patient history!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

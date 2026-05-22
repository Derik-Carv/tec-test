import { Injectable } from '@nestjs/common';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import 'dotenv/config';
import { PrismaClient } from '../../prisma/generated/client.js';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const db = process.env.DATABASE_URL || 'file:./dev.db';
    const adapter = new PrismaBetterSqlite3({ url: db });
    super({ adapter });
  }
}

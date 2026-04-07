import { PrismaClient } from '@prisma/client';
import duckdb from 'duckdb';
import path from 'path';

const prisma = new PrismaClient();

const dbPath = process.env.DUCKDB_PATH || './data/analytics.duckdb';
const duck = new duckdb.Database(dbPath);

export const queryDuckDB = (query: string): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    duck.all(query, (err, res) => {
      if (err) reject(err);
      else resolve(res);
    });
  });
};

export { prisma, duck };

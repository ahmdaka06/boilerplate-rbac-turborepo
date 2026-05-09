import 'reflect-metadata';

import { config } from 'dotenv';
import { resolve } from 'node:path';
import { DataSource } from 'typeorm';

config({
  path: resolve(process.cwd(), '../../.env'),
});

config({
  path: resolve(process.cwd(), '.env'),
  override: true,
});

export default new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST ?? 'localhost',
  port: Number(process.env.DATABASE_PORT ?? 5432),
  username: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_DB,

  entities: ['src/**/*.entity.ts'],
  migrations: ['migrations/*.ts'],

  migrationsTableName: 'migrations',
  migrationsRun: false,
  synchronize: false,
});
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { appConfig } from './config/app.config';
import { envFilePath } from './config/env.config';
import { databaseConfig } from './database/database.config';
import { createTypeOrmOptions } from './database/typeorm.config';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath,
            load: [appConfig, databaseConfig],
        }),

        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: createTypeOrmOptions,
        }),
    ],
    exports: [ConfigModule, TypeOrmModule],
})
export class SharedModule {}
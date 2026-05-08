import { DocumentBuilder } from '@nestjs/swagger';

export const swaggerConfig = new DocumentBuilder()
    .setTitle('RBAC API')
    .setDescription('RBAC boilerplate API documentation')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
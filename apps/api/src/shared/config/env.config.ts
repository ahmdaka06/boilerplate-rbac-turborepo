import { resolve } from 'node:path';

export const envFilePath = [
    resolve(process.cwd(), '../../.env'),
    resolve(process.cwd(), '.env'),
];
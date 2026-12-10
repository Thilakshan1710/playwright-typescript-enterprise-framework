
import dotenv from 'dotenv';
import path from 'path';

const testEnvironment = (process.env.TEST_ENV || 'qa').toLowerCase();

if (!['qa', 'uat'].includes(testEnvironment)) {
  throw new Error(`Invalid environment: ${testEnvironment}. Use qa or uat.`);
}

dotenv.config({
  path: path.resolve(process.cwd(), `.env.${testEnvironment}`),
});

export const env = {
  baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
  apiBaseURL: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  environment: process.env.ENV || testEnvironment.toUpperCase(),
};

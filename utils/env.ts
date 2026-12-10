import dotenv from 'dotenv';

const environment = process.env.TEST_ENV || 'QA';

dotenv.config({
  path: `.env.${environment.toLowerCase()}`,
});

export const config = {
  baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
  environment,
};

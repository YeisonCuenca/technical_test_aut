import dotenv from 'dotenv';

dotenv.config();

function getRequiredEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}. Please check your .env file.`);
  }
  return value;
}

export const env = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com/',
  demoblazeApiUrl: process.env.DEMOBLAZE_API_URL || 'https://api.demoblaze.com',
  username: getRequiredEnv('SAUCE_USERNAME'),
  password: getRequiredEnv('SAUCE_PASSWORD'),
};
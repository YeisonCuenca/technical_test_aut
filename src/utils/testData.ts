import { randomUUID } from 'node:crypto';
import { DemoblazeAuthPayload } from '../models/AuthPayload';

export const INVALID_PASSWORD = 'WrongPassword999!';

export function createUniqueUser(): DemoblazeAuthPayload {
  const uniqueSuffix = randomUUID().replace(/-/g, '').slice(0, 12);
  return {
    username: `qa_user_${uniqueSuffix}`,
    password: 'TestPassword123!',
  };
}
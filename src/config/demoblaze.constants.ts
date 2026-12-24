export const DEMOBLAZE_ENDPOINTS = {
  SIGNUP: '/signup',
  LOGIN: '/login',
} as const;

export const HTTP_STATUS = {
  OK: 200,
} as const;

export const DEMOBLAZE_MESSAGES = {
  USER_ALREADY_EXISTS: 'This user already exist.',
  WRONG_PASSWORD: 'Wrong password.',
  USER_DOES_NOT_EXIST: 'User does not exist.',
} as const;

export const DEMOBLAZE_PATTERNS = {
  AUTH_TOKEN: /^Auth_token:\s+\S+$/,
} as const;
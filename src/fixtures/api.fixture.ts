import axios, { AxiosError, AxiosResponse } from 'axios';
import { Actor } from '@serenity-js/core';
import { test as serenityTest } from '@serenity-js/playwright-test';
import { CallAnApi } from '@serenity-js/rest';
import { env } from '../config/env';

interface RawApiExchange {
  timestamp: string;
  request: {
    method: string;
    url: string;
    headers: unknown;
    body: unknown;
  };
  response: {
    status: number;
    statusText: string;
    headers: unknown;
    body: unknown;
  };
}

function parseRawBody(data: unknown): unknown {
  if (typeof data !== 'string') {
    return data;
  }
  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
}

function buildExchange(response: AxiosResponse): RawApiExchange {
  const baseUrl = response.config.baseURL ?? '';
  const path = response.config.url ?? '';
  const fullUrl = path.startsWith('http') ? path : `${baseUrl}${path}`;

  return {
    timestamp: new Date().toISOString(),
    request: {
      method: (response.config.method ?? 'GET').toUpperCase(),
      url: fullUrl,
      headers: response.config.headers,
      body: parseRawBody(response.config.data),
    },
    response: {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      body: response.data,
    },
  };
}

export const apiTest = serenityTest.extend<{ apiActor: Actor }>({
  apiActor: async ({ actor }, use, testInfo) => {
    const exchanges: RawApiExchange[] = [];
    const client = axios.create({
      baseURL: env.demoblazeApiUrl,
      timeout: 15000,
    });

    client.interceptors.response.use(
      (response) => {
        exchanges.push(buildExchange(response));
        return response;
      },
      (error: AxiosError) => {
        if (error.response) {
          exchanges.push(buildExchange(error.response));
        }
        return Promise.reject(error);
      },
    );

    try {
      await use(actor.whoCan(CallAnApi.using(client)));
    } finally {
      if (exchanges.length > 0) {
        await testInfo.attach('api-raw-trace.json', {
          body: JSON.stringify(exchanges, null, 2),
          contentType: 'application/json',
        });
      }
    }
  },
});

export { describe } from '@serenity-js/playwright-test';
import { Answerable } from '@serenity-js/core';
import { LastResponse } from '@serenity-js/rest';

export const ApiResponse = {
  status: (): Answerable<number> =>
    LastResponse.status(),

  body: <T>(): Answerable<T> =>
    LastResponse.body<T>(),
};
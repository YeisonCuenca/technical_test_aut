import { Task } from '@serenity-js/core';
import { PostRequest, Send } from '@serenity-js/rest';
import { Ensure, equals } from '@serenity-js/assertions';
import { DemoblazeAuthPayload } from '../models/AuthPayload';
import { DEMOBLAZE_ENDPOINTS, HTTP_STATUS } from '../config/demoblaze.constants';
import { ApiResponse } from '../questions/ApiResponse';

const encodeBase64 = (value: string): string =>
  Buffer.from(value, 'utf-8').toString('base64');

const encodeCredentials = (credentials: DemoblazeAuthPayload): DemoblazeAuthPayload => ({
  username: credentials.username,
  password: Buffer.from(credentials.password, 'utf-8').toString('base64'),
});

export const DemoblazeAuth = {
  signUp: (credentials: DemoblazeAuthPayload) => {

    return Task.where(`#actor sends a signup request for user "${credentials.username}"`,
      Send.a(PostRequest.to(DEMOBLAZE_ENDPOINTS.SIGNUP).with(encodeCredentials(credentials))),
    );
  },

  ensureUserRegistered: (credentials: DemoblazeAuthPayload) =>
    Task.where(`#actor ensures user "${credentials.username}" is registered as precondition`,
      DemoblazeAuth.signUp(credentials),
      Ensure.that(ApiResponse.status(), equals(HTTP_STATUS.OK)),
      Ensure.that(ApiResponse.body<string>(), equals('')),
    ),

  login: (credentials: DemoblazeAuthPayload) => {

    return Task.where(`#actor sends a login request for user "${credentials.username}"`,
      Send.a(PostRequest.to(DEMOBLAZE_ENDPOINTS.LOGIN).with(encodeCredentials(credentials))),
    );
  },
};
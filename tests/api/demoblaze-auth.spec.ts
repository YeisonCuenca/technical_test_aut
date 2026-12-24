import { Ensure, equals, matches } from '@serenity-js/assertions';
import { apiTest as it, describe } from '../../src/fixtures/api.fixture';
import {
  DEMOBLAZE_MESSAGES,
  DEMOBLAZE_PATTERNS,
  HTTP_STATUS,
} from '../../src/config/demoblaze.constants';
import { DemoblazeAuth } from '../../src/tasks/DemoblazeAuth';
import { DemoblazeErrorResponse } from '../../src/models/AuthPayload';
import { ApiResponse } from '../../src/questions/ApiResponse';
import { createUniqueUser, INVALID_PASSWORD } from '../../src/utils/testData';

describe('Demoblaze REST API - Signup & Login', () => {
  it('1. Creates a new user via /signup', async ({ apiActor }) => {
    const user = createUniqueUser();

    await apiActor.attemptsTo(
      DemoblazeAuth.signUp(user),
      Ensure.that(ApiResponse.status(), equals(HTTP_STATUS.OK)),
      Ensure.that(ApiResponse.body<string>(), equals('')),
    );
  });

  it('2. Rejects creating an already existing user via /signup', async ({ apiActor }) => {
    const user = createUniqueUser();

    await apiActor.attemptsTo(
      DemoblazeAuth.ensureUserRegistered(user),
      DemoblazeAuth.signUp(user),
      Ensure.that(ApiResponse.status(), equals(HTTP_STATUS.OK)),
      Ensure.that(
        ApiResponse.body<DemoblazeErrorResponse>(),
        equals({ errorMessage: DEMOBLAZE_MESSAGES.USER_ALREADY_EXISTS }),
      ),
    );
  });

  it('3. Authenticates successfully with valid credentials via /login', async ({ apiActor }) => {
    const user = createUniqueUser();

    await apiActor.attemptsTo(
      DemoblazeAuth.ensureUserRegistered(user),
      DemoblazeAuth.login(user),
      Ensure.that(ApiResponse.status(), equals(HTTP_STATUS.OK)),
      Ensure.that(ApiResponse.body<string>(), matches(DEMOBLAZE_PATTERNS.AUTH_TOKEN)),
    );
  });

  it('4. Rejects authentication with invalid password via /login', async ({ apiActor }) => {
    const user = createUniqueUser();

    await apiActor.attemptsTo(
      DemoblazeAuth.ensureUserRegistered(user),
      DemoblazeAuth.login({ username: user.username, password: INVALID_PASSWORD }),
      Ensure.that(ApiResponse.status(), equals(HTTP_STATUS.OK)),
      Ensure.that(
        ApiResponse.body<DemoblazeErrorResponse>(),
        equals({ errorMessage: DEMOBLAZE_MESSAGES.WRONG_PASSWORD }),
      ),
    );
  });

  it('5. Rejects authentication with non-existent user via /login', async ({ apiActor }) => {
    const nonExistentUser = createUniqueUser();

    await apiActor.attemptsTo(
      DemoblazeAuth.login({ username: nonExistentUser.username, password: INVALID_PASSWORD }),
      Ensure.that(ApiResponse.status(), equals(HTTP_STATUS.OK)),
      Ensure.that(
        ApiResponse.body<DemoblazeErrorResponse>(),
        equals({ errorMessage: DEMOBLAZE_MESSAGES.USER_DOES_NOT_EXIST }),
      ),
    );
  });
});
import { Task } from '@serenity-js/core';
import { Click, Enter, Navigate } from '@serenity-js/web';
import { Credentials } from '../models/CheckoutData';
import { LoginPage } from '../ui/LoginPage';

export const Authenticate = {
  with: (credentials: Credentials) =>
    Task.where(`#actor logs in as "${credentials.username}"`,
      Navigate.to('/'),
      Enter.theValue(credentials.username).into(LoginPage.usernameInput()),
      Enter.theValue(credentials.password).into(LoginPage.passwordInput()),
      Click.on(LoginPage.loginButton()),
    ),
};
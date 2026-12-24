import { By, PageElement } from '@serenity-js/web';

export const CheckoutPage = {
  firstNameInput: () => PageElement.located(By.css('[data-test="firstName"]')).describedAs('first name input'),
  lastNameInput: () => PageElement.located(By.css('[data-test="lastName"]')).describedAs('last name input'),
  postalCodeInput: () => PageElement.located(By.css('[data-test="postalCode"]')).describedAs('postal code input'),
  continueButton: () => PageElement.located(By.css('[data-test="continue"]')).describedAs('continue button'),
  finishButton: () => PageElement.located(By.css('[data-test="finish"]')).describedAs('finish button'),
  completeHeader: () => PageElement.located(By.css('[data-test="complete-header"]')).describedAs('order confirmation header'),
};
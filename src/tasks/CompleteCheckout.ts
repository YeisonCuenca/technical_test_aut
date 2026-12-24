import { Task } from '@serenity-js/core';
import { Click, Enter } from '@serenity-js/web';
import { CustomerInfo } from '../models/CheckoutData';
import { InventoryPage } from '../ui/InventoryPage';
import { CartPage } from '../ui/CartPage';
import { CheckoutPage } from '../ui/CheckoutPage';

export const OpenCart = {
  toReviewItems: () =>
    Task.where(`#actor opens the cart to review items`,
      Click.on(InventoryPage.cartLink()),
    ),
};

export const CompleteCheckout = {
  withCustomerInfo: (customer: CustomerInfo) =>
    Task.where(`#actor completes the checkout form and finishes the order`,
      Click.on(CartPage.checkoutButton()),
      Enter.theValue(customer.firstName).into(CheckoutPage.firstNameInput()),
      Enter.theValue(customer.lastName).into(CheckoutPage.lastNameInput()),
      Enter.theValue(customer.postalCode).into(CheckoutPage.postalCodeInput()),
      Click.on(CheckoutPage.continueButton()),
      Click.on(CheckoutPage.finishButton()),
    ),
};
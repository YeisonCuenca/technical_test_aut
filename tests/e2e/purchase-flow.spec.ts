import { describe, it } from '@serenity-js/playwright-test';
import { Ensure, equals, matches } from '@serenity-js/assertions';
import { env } from '../../src/config/env';
import { Authenticate } from '../../src/tasks/Authenticate';
import { AddProductsToCart } from '../../src/tasks/AddProductsToCart';
import { OpenCart, CompleteCheckout } from '../../src/tasks/CompleteCheckout';
import { CartSummary, OrderConfirmation } from '../../src/questions/OrderConfirmation';

describe('SauceDemo E2E Purchase Flow', () => {
  it('allows a standard user to purchase two products until final confirmation', async ({ actor }) => {
    const productsToBuy = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ];

    const customerData = {
      firstName: 'Yeison',
      lastName: 'Cuenca',
      postalCode: '410001',
    };

    await actor.attemptsTo(
      Authenticate.with({ username: env.username, password: env.password }),
      AddProductsToCart.named(...productsToBuy),
      Ensure.that(CartSummary.badgeCount(), equals(String(productsToBuy.length))),
      OpenCart.toReviewItems(),
      Ensure.that(CartSummary.productNames(), equals(productsToBuy)),
      CompleteCheckout.withCustomerInfo(customerData),
      Ensure.that(OrderConfirmation.message(), matches(/THANK YOU FOR YOUR ORDER/i)),
    );
  });
});
import { Answerable } from '@serenity-js/core';
import { Text } from '@serenity-js/web';
import { CheckoutPage } from '../ui/CheckoutPage';
import { CartPage } from '../ui/CartPage';
import { InventoryPage } from '../ui/InventoryPage';

export const OrderConfirmation = {
  message: (): Answerable<string> =>
    Text.of(CheckoutPage.completeHeader())
      .describedAs('the order confirmation message'),
};

export const CartSummary = {
  badgeCount: (): Answerable<string> =>
    Text.of(InventoryPage.cartBadge())
      .describedAs('the shopping cart badge count'),

  productNames: (): Answerable<string[]> =>
    Text.ofAll(CartPage.itemNames())
      .describedAs('the product names in the cart'),
};
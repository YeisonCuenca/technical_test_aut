import { By, PageElement, PageElements } from '@serenity-js/web';

export const CartPage = {
  itemNames: () => PageElements.located(By.css('[data-test="inventory-item-name"]')).describedAs('cart item names'),
  checkoutButton: () => PageElement.located(By.css('[data-test="checkout"]')).describedAs('checkout button'),
};
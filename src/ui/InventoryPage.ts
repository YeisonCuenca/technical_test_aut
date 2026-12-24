import { By, PageElement } from '@serenity-js/web';

export const InventoryPage = {
  addToCartButtonFor: (productName: string) => {
    const slug = productName.toLowerCase().replace(/\s+/g, '-');
    return PageElement.located(By.css(`[data-test="add-to-cart-${slug}"]`))
      .describedAs(`add to cart button for "${productName}"`);
  },
  cartBadge: () => PageElement.located(By.css('[data-test="shopping-cart-badge"]')).describedAs('shopping cart badge'),
  cartLink: () => PageElement.located(By.css('[data-test="shopping-cart-link"]')).describedAs('shopping cart link'),
};
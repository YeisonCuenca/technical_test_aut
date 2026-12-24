import { Task } from '@serenity-js/core';
import { Click } from '@serenity-js/web';
import { InventoryPage } from '../ui/InventoryPage';

export const AddProductsToCart = {
  named: (...productNames: string[]) =>
    Task.where(`#actor adds "${productNames.join('", "')}" to the cart`,
      ...productNames.map(name => Click.on(InventoryPage.addToCartButtonFor(name))),
    ),
};
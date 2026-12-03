import { expect } from '@mobilewright/test';
import { Logger } from '../utilities/logger.js';

export class ProductsPage {
    constructor(screen) {
        this.screen = screen;
        this.productCards = screen
            .getByTestId('rv_products')
            .getByType('androidx.cardview.widget.CardView');
    }

    async verifyProductsScreen() {
        await expect(this.screen.getByTestId('tv_products_title')).toHaveText('Products');
        await expect(this.screen.getByTestId('rv_products')).toBeVisible();
    }

    async addProduct(productName, expectedCartCount) {
        const productCard = this.productCards.filter({ hasText: productName });
        await expect(productCard).toHaveCount(1);

        const displayedName = productCard.getByTestId('tv_product_name');
        await expect(displayedName).toHaveText(productName);

        const addButton = productCard.getByTestId('btn_add_to_cart');
        await expect(addButton).toBeVisible();
        await expect(addButton).toBeEnabled();
        await addButton.tap();
        await expect(this.screen.getByTestId('tv_cart_badge')).toHaveText(String(expectedCartCount));
        Logger.success(`Added ${productName} to the cart`);
    }

    async openCart() {
        const cartIcon = this.screen.getByTestId('layout_cart_icon');
        await expect(cartIcon).toBeVisible();
        await cartIcon.tap();
    }
}

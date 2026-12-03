import { expect } from '@mobilewright/test';

export class CartPage {
    constructor(screen) {
        this.screen = screen;
        this.cartItems = screen
            .getByTestId('rv_cart')
            .getByType('androidx.cardview.widget.CardView');
    }

    async verifyContents(products) {
        await expect(this.screen.getByTestId('tv_cart_title')).toHaveText('My Cart');
        await expect(this.cartItems).toHaveCount(products.length);

        for (const productName of products) {
            const cartItem = this.cartItems.filter({ hasText: productName });
            await expect(cartItem).toHaveCount(1);
            await expect(cartItem.getByTestId('tv_cart_item_name')).toHaveText(productName);
            await expect(cartItem.getByTestId('tv_qty_value')).toHaveText('1');
        }
    }

    async proceedToCheckout() {
        const checkoutButton = this.screen.getByTestId('btn_checkout');
        await expect(checkoutButton).toBeVisible();
        await expect(checkoutButton).toBeEnabled();
        await checkoutButton.tap();
    }
}

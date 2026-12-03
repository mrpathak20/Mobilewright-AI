import { expect } from '@mobilewright/test';

export class CheckoutPage {
    constructor(screen) {
        this.screen = screen;
        this.couponInput = screen.getByTestId('et_coupon');
    }

    async verifyCheckoutScreen() {
        await expect(this.screen.getByTestId('tv_checkout_title')).toHaveText('Checkout');
        await expect(this.screen.getByTestId('tv_order_summary')).toBeVisible();
        await expect(this.screen.getByTestId('et_address')).toBeVisible();
        await expect(this.screen.getByTestId('et_city')).toBeVisible();
    }

    async enterAndApplyCoupon(couponCode) {
        await this.couponInput.fill(couponCode);
        await expect(this.couponInput).toHaveValue(couponCode);
        await this.screen.keyboard.hide();
        await this.screen.getByTestId('btn_apply_coupon').tap();
    }

    async verifyCouponApplied() {
        await expect(this.screen.getByTestId('tv_discount_label')).toHaveText('Coupon applied: 20% off');
    }

    async enterDeliveryAddress({ deliveryAddress, city }) {
        const addressInput = this.screen.getByTestId('et_address');
        const cityInput = this.screen.getByTestId('et_city');

        await addressInput.fill(deliveryAddress);
        await cityInput.fill(city);
        await this.screen.keyboard.hide();

        await expect(addressInput).toHaveValue(deliveryAddress);
        await expect(cityInput).toHaveValue(city);
    }

    async placeOrder() {
        const placeOrderButton = this.screen.getByTestId('btn_place_order');
        await expect(placeOrderButton).toBeVisible();
        await expect(placeOrderButton).toBeEnabled();
        await placeOrderButton.tap();
    }
}

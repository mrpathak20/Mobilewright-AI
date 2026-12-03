import { expect } from '@mobilewright/test';

export class OrderConfirmationPage {
    constructor(screen) {
        this.screen = screen;
    }

    async verifyConfirmationTitle() {
        await expect(this.screen.getByTestId('tv_confirmation_title')).toHaveText('Order Placed Successfully!');
    }

    async captureOrderId() {
        await expect(this.screen.getByTestId('tv_confirmation_id_label')).toHaveText('Confirmation ID');
        const orderIdLocator = this.screen.getByTestId('tv_confirmation_id');
        await expect(orderIdLocator).toBeVisible();
        const orderId = (await orderIdLocator.getText()).trim();
        expect(orderId).not.toBe('');
        return orderId;
    }
}

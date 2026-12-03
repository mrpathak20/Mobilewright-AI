import { expect } from '@mobilewright/test';
import { Logger } from '../utilities/logger.js';

export class HomePage {
    constructor(screen) {
        this.screen = screen;
    }

    async verifyHomeScreen() {
        Logger.info('Verifying QA Shop home screen');
        await expect(this.screen.getByText('🛍️ QA Shop')).toBeVisible();
        Logger.success('QA Shop home screen verified successfully');
    }

    async openShop() {
        const shopNowButton = this.screen.getByTestId('btn_shop_now');
        await expect(shopNowButton).toBeVisible();
        await expect(shopNowButton).toBeEnabled();
        await shopNowButton.tap();
        Logger.success('Opened the shop from the registration summary');
    }
}

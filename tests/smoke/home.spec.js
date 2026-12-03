
import { test } from '../baseTest.js';
import { HomePage } from '../../pages/homePage.js';

test.describe('QA Shop App - Smoke Tests', () => {
    test('app launches and shows home screen', async ({ screen }) => {
        const homePage = new HomePage(screen);
        await homePage.verifyHomeScreen();
    });
});

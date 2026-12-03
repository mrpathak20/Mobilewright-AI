import { HomePage } from '../../pages/homePage.js';
import { ProductsPage } from '../../pages/productsPage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';
import { CartPage } from '../../pages/cartPage.js';
import { CheckoutPage } from '../../pages/checkoutPage.js';
import { OrderConfirmationPage } from '../../pages/orderConfirmationPage.js';
import { Logger } from '../../utilities/logger.js';
import { test } from '../baseTest.js';
import { validRegistrationData } from '../../test-data/registrationData.js';
import { shoppingJourneyData } from '../../test-data/shoppingData.js';

function expectedRegistrationSummary(data) {
    const gender = data.gender === 'male' ? 'Male' : 'Female';
    return `Welcome ${data.name}! (${gender}, ${data.country})\nInterests: ${data.interests.join(', ')}`;
}

test('Complaint E2E Journey - Registration to Successful Order Placement', async ({ screen }) => {
    test.setTimeout(120_000);

    const homePage = new HomePage(screen);
    const registrationPage = new RegistrationPage(screen);

    Logger.info('Step 1: Registering the shopper');
    await homePage.verifyHomeScreen();
    await registrationPage.verifyRegistrationScreen();
    await registrationPage.enterName(validRegistrationData.name);
    await registrationPage.enterEmail(validRegistrationData.email);
    await registrationPage.enterPhone(validRegistrationData.phone);
    await registrationPage.selectCountry(validRegistrationData.country);
    await registrationPage.selectGender(validRegistrationData.gender);
    await registrationPage.selectShoppingInterests(validRegistrationData.interests);
    await registrationPage.verifyEnteredValues(validRegistrationData);
    await registrationPage.submitForm();
    await registrationPage.verifySubmissionResult(expectedRegistrationSummary(validRegistrationData));

    Logger.info('Step 2: Opening the shop');
    await homePage.openShop();
    const productsPage = new ProductsPage(screen);
    await productsPage.verifyProductsScreen();

    Logger.info('Step 3: Adding products to the cart');
    for (const [index, productName] of shoppingJourneyData.products.entries()) {
        await productsPage.addProduct(productName, index + 1);
    }

    Logger.info('Step 4: Opening the shopping cart');
    await productsPage.openCart();
    const cartPage = new CartPage(screen);
    await cartPage.verifyContents(shoppingJourneyData.products);

    Logger.info('Step 5: Proceeding to checkout');
    await cartPage.proceedToCheckout();
    const checkoutPage = new CheckoutPage(screen);
    await checkoutPage.verifyCheckoutScreen();

    Logger.info('Step 6: Applying the QA20 coupon');
    await checkoutPage.enterAndApplyCoupon(shoppingJourneyData.coupon);
    await checkoutPage.verifyCouponApplied();
    Logger.success('QA20 coupon applied with the displayed 20% discount');

    Logger.info('Step 7: Entering the delivery address');
    await checkoutPage.enterDeliveryAddress(shoppingJourneyData.address);

    Logger.info('Step 8: Placing the order');
    await checkoutPage.placeOrder();
    const orderConfirmationPage = new OrderConfirmationPage(screen);
    await orderConfirmationPage.verifyConfirmationTitle();
    const orderId = await orderConfirmationPage.captureOrderId();
    Logger.success(`Order placed successfully. Order ID: ${orderId}`);
});


import { test } from '../baseTest.js';
import { HomePage } from '../../pages/homePage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';
import {
    emptyMandatoryFieldData,
    invalidEmailData,
    invalidPhoneData,
    validRegistrationData,
} from '../../test-data/registrationData.js';

async function enterCompleteRegistration(page, data) {
    await page.enterName(data.name);
    await page.enterEmail(data.email);
    await page.enterPhone(data.phone);
    await page.selectCountry(data.country);
    await page.selectGender(data.gender);
    await page.selectShoppingInterests(data.interests);
}

function expectedSummary(data) {
    const gender = data.gender === 'male' ? 'Male' : 'Female';
    return `Welcome ${data.name}! (${gender}, ${data.country})\nInterests: ${data.interests.join(', ')}`;
}

test.describe('QA Shop registration', () => {
    test('registration form accepts and verifies user details', async ({ screen }) => {
        const homePage = new HomePage(screen);
        const registrationPage = new RegistrationPage(screen);

        await homePage.verifyHomeScreen();
        await registrationPage.verifyRegistrationScreen();
        await registrationPage.enterName(validRegistrationData.name);
        await registrationPage.enterEmail(validRegistrationData.email);
        await registrationPage.enterPhone(validRegistrationData.phone);
        await registrationPage.verifyEnteredValues(validRegistrationData);
    });

    test('empty mandatory fields show the name validation message', async ({ screen }) => {
        const registrationPage = new RegistrationPage(screen);

        await registrationPage.verifyRegistrationScreen();
        await registrationPage.enterName(emptyMandatoryFieldData.name);
        await registrationPage.enterEmail(emptyMandatoryFieldData.email);
        await registrationPage.enterPhone(emptyMandatoryFieldData.phone);
        await registrationPage.submitForm();
        await registrationPage.verifyValidationMessage('Name is required');
    });

    test('an empty email is reported as invalid after entering a name', async ({ screen }) => {
        const registrationPage = new RegistrationPage(screen);

        await registrationPage.enterName(validRegistrationData.name);
        await registrationPage.submitForm();
        await registrationPage.verifyValidationMessage('Valid email is required');
    });

    test('invalid email shows the application validation message', async ({ screen }) => {
        const registrationPage = new RegistrationPage(screen);

        await registrationPage.enterName(invalidEmailData.name);
        await registrationPage.enterEmail(invalidEmailData.email);
        await registrationPage.submitForm();
        await registrationPage.verifyValidationMessage('Valid email is required');
    });

    test('country selection updates the registration form', async ({ screen }) => {
        const registrationPage = new RegistrationPage(screen);

        await registrationPage.verifyRegistrationScreen();
        await registrationPage.selectCountry('USA');
        await registrationPage.verifySelectedCountry('USA');
    });

    test('gender selection checks the chosen radio option', async ({ screen }) => {
        const registrationPage = new RegistrationPage(screen);

        await registrationPage.verifyRegistrationScreen();
        await registrationPage.selectGender('female');
        await registrationPage.verifySelectedGender('female');
    });

    test('multiple shopping interests can be selected together', async ({ screen }) => {
        const registrationPage = new RegistrationPage(screen);
        const interests = ['Electronics', 'Fashion', 'Sports'];

        await registrationPage.verifyRegistrationScreen();
        await registrationPage.selectShoppingInterests(interests);
        await registrationPage.verifySelectedShoppingInterests(interests);
    });

    test('valid registration displays the saved profile summary', async ({ screen }) => {
        const registrationPage = new RegistrationPage(screen);

        await registrationPage.verifyRegistrationScreen();
        await enterCompleteRegistration(registrationPage, validRegistrationData);
        await registrationPage.verifyEnteredValues(validRegistrationData);
        await registrationPage.submitForm();
        await registrationPage.verifySubmissionResult(expectedSummary(validRegistrationData));
    });

    test('the app currently accepts nonnumeric phone values', async ({ screen }) => {
        const registrationPage = new RegistrationPage(screen);

        await registrationPage.verifyRegistrationScreen();
        await enterCompleteRegistration(registrationPage, invalidPhoneData);
        await registrationPage.submitForm();
        await registrationPage.verifyEnteredValues(invalidPhoneData);
        await registrationPage.verifySubmissionResult(expectedSummary(invalidPhoneData));
    });
});

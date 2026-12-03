import { expect } from '@mobilewright/test';
import { Logger } from '../utilities/logger.js';

const genderTestIds = {
    male: 'rb_male',
    female: 'rb_female',
};

const interestTestIds = {
    Electronics: 'cb_electronics',
    Fashion: 'cb_fashion',
    Books: 'cb_books',
    Sports: 'cb_sports',
};

export class RegistrationPage {
    constructor(screen) {
        this.screen = screen;
        this.nameInput = screen.getByTestId('et_full_name');
        this.emailInput = screen.getByTestId('et_email');
        this.phoneInput = screen.getByTestId('et_phone');
    }

    async verifyRegistrationScreen() {
        Logger.info('Verifying registration screen');
        await expect(this.screen.getByText('🛍️ QA Shop')).toBeVisible();
        await expect(this.screen.getByText('Tell us about yourself')).toBeVisible();
        await expect(this.nameInput).toBeVisible();
        await expect(this.emailInput).toBeVisible();
        await expect(this.phoneInput).toBeVisible();
        await expect(this.screen.getByTestId('spinner_country')).toBeVisible();
        await expect(this.screen.getByTestId('rb_male')).toBeVisible();
        await expect(this.screen.getByTestId('rb_female')).toBeVisible();
        await expect(this.screen.getByTestId('cb_electronics')).toBeVisible();
        await expect(this.screen.getByTestId('cb_fashion')).toBeVisible();
        await expect(this.screen.getByTestId('cb_books')).toBeVisible();
        await expect(this.screen.getByTestId('cb_sports')).toBeVisible();
        await expect(this.screen.getByTestId('btn_submit')).toBeVisible();
        Logger.success('Registration screen verified successfully');
    }

    async enterName(name) {
        await this.nameInput.fill(name);
        await expect(this.nameInput).toHaveValue(name);
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
        await expect(this.emailInput).toHaveValue(email);
    }

    async enterPhone(phone) {
        await this.phoneInput.fill(phone);
        await expect(this.phoneInput).toHaveValue(phone);
    }

    async verifyEnteredValues({ name, email, phone }) {
        await expect(this.nameInput).toHaveValue(name);
        await expect(this.emailInput).toHaveValue(email);
        await expect(this.phoneInput).toHaveValue(phone);
        expect(await this.nameInput.getValue()).toBe(name);
        expect(await this.emailInput.getValue()).toBe(email);
        expect(await this.phoneInput.getValue()).toBe(phone);
    }

    async selectCountry(country) {
        await this.screen.getByTestId('spinner_country').tap();
        await this.screen.getByText(country, { exact: true }).tap();
        await this.verifySelectedCountry(country);
    }

    async verifySelectedCountry(country) {
        await expect(this.screen.getByText(country, { exact: true })).toBeVisible();
    }

    async selectGender(gender) {
        const testId = genderTestIds[gender];
        if (!testId) {
            throw new Error(`Unsupported gender: ${gender}`);
        }
        await this.screen.getByTestId(testId).check();
        await this.verifySelectedGender(gender);
    }

    async verifySelectedGender(gender) {
        const testId = genderTestIds[gender];
        if (!testId) {
            throw new Error(`Unsupported gender: ${gender}`);
        }
        await expect(this.screen.getByTestId(testId)).toBeChecked();
        const otherGender = gender === 'male' ? 'female' : 'male';
        await expect(this.screen.getByTestId(genderTestIds[otherGender])).not.toBeChecked();
    }

    async selectShoppingInterests(interests) {
        const unsupported = interests.filter((interest) => !interestTestIds[interest]);
        if (unsupported.length > 0) {
            throw new Error(`Unsupported shopping interests: ${unsupported.join(', ')}`);
        }

        for (const [interest, testId] of Object.entries(interestTestIds)) {
            await this.screen.getByTestId(testId).setChecked(interests.includes(interest));
        }
        await this.verifySelectedShoppingInterests(interests);
    }

    async verifySelectedShoppingInterests(interests) {
        for (const [interest, testId] of Object.entries(interestTestIds)) {
            const checkbox = this.screen.getByTestId(testId);
            if (interests.includes(interest)) {
                await expect(checkbox).toBeChecked();
            } else {
                await expect(checkbox).not.toBeChecked();
            }
        }
    }

    async submitForm() {
        await this.screen.keyboard.hide();
        const submitButton = this.screen.getByTestId('btn_submit');
        await submitButton.scrollIntoViewIfNeeded();
        await submitButton.tap();
    }

    async verifyValidationMessage(message) {
        await expect(this.screen.getByText(message, { exact: true })).toBeVisible();
    }

    async verifySubmissionResult(summary) {
        await expect(this.screen.getByTestId('tv_form_summary')).toHaveText(summary);
        await expect(this.screen.getByTestId('btn_shop_now')).toBeVisible();
        Logger.success('Registration result verified successfully');
    }
}

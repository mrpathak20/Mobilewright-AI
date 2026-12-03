
import { test as base, expect } from '@mobilewright/test';
import { Logger } from '../utilities/logger.js';

export const test = base;

export { expect };

test.beforeEach(async ({}, testInfo) => {
    Logger.info(`Starting test: ${testInfo.title}`);
});

test.afterEach(async ({}, testInfo) => {
    if (testInfo.status === 'passed') {
        Logger.success(`PASSED: ${testInfo.title}`);
    } else {
        Logger.error(`FAILED: ${testInfo.title}`);
    }
});

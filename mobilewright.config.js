// @ts-check
import { defineConfig } from 'mobilewright';

export default defineConfig({
    testDir: './tests',

    platform: 'android',
    deviceType: 'emulator',
    deviceName: /Pixel 8/,
    osVersion: '17',

    bundleId: 'com.qademo.qashop',

    reporter: [['html', { open: 'never' }]],
});
# Mobilewright AI

### Native Android Mobile Automation Framework | JavaScript | Mobilewright

Mobilewright AI is a JavaScript-based native Android mobile automation framework built using [Mobilewright](https://www.mobilewright.dev/) and `@mobilewright/test`.

The project demonstrates structured mobile UI automation using the Page Object Model (POM), reusable page classes, centralised test data, custom logging, and organised smoke and regression test suites.

The framework currently uses an Android emulator configuration and the QA Shop demo application.

## Key Features

- **Native Android UI Automation:** Automate Android application screens and user interactions.
- **Page Object Model:** Maintain separate page classes for registration, home, products, cart, checkout, and order confirmation.
- **Reusable Test Components:** Keep test logic separate from page interactions and test data.
- **Smoke Testing:** Validate application launch, registration screen, and core registration functionality.
- **Regression Testing:** Organise broader application scenarios and end-to-end shopping coverage.
- **Data-Driven Testing:** Maintain reusable registration and shopping journey data.
- **Custom Logging:** Timestamped INFO, SUCCESS, and ERROR messages.
- **Assertions:** Validate UI elements, entered values, selections, cart contents, coupon application, and order confirmation.
- **HTML Reporting:** Generate test reports using the configured HTML reporter.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Automation scripting |
| Node.js | Runtime environment |
| Mobilewright | Native mobile automation |
| @mobilewright/test | Test runner and assertions |
| Android SDK | Android device and emulator management |
| Android Emulator | Test execution environment |
| Git & GitHub | Version control |

## Project Architecture

```text
Mobilewright_AI/
│
├── config/
│   └── appConfig.js
│
├── pages/
│   ├── cartPage.js
│   ├── checkoutPage.js
│   ├── homePage.js
│   ├── orderConfirmationPage.js
│   ├── productsPage.js
│   └── registrationPage.js
│
├── test-data/
│   ├── registrationData.js
│   └── shoppingData.js
│
├── tests/
│   ├── baseTest.js
│   │
│   ├── regression/
│   │   ├── appNavigation.spec.js
│   │   └── complaintE2EJourney.spec.js
│   │
│   └── smoke/
│       ├── home.spec.js
│       └── registration.spec.js
│
├── utilities/
│   └── logger.js
│
├── mobilewright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Framework Design

### 1. Configuration Layer

`mobilewright.config.js` defines the Android execution settings, test directory, target device, application package, and HTML reporter.

### 2. Page Object Model

Each application screen has a dedicated page class.

| Page Class | Responsibility |
|---|---|
| RegistrationPage | Registration fields, country, gender, interests, and validation |
| HomePage | Home screen verification and shop navigation |
| ProductsPage | Product verification and adding products to cart |
| CartPage | Cart item and quantity verification |
| CheckoutPage | Checkout, coupon, delivery details, and order placement |
| OrderConfirmationPage | Order confirmation and order ID validation |

### 3. Test Layer

Tests are organised into two primary suites:

- `tests/smoke/` — Application launch and registration checks.
- `tests/regression/` — Application navigation and shopping journey scenarios.

### 4. Test Data Layer

Test data is maintained independently from test implementation.

- `registrationData.js` — Valid registration data, invalid email, empty mandatory fields, and invalid phone data.
- `shoppingData.js` — Product names, coupon code, and delivery address.

### 5. Logging Utility

`utilities/logger.js` provides timestamped logging methods:

- `Logger.info()`
- `Logger.success()`
- `Logger.error()`

The base test file also logs test execution results after each test.

## Test Coverage

### Smoke Tests

**Home screen**
- Verify that the application launches.
- Verify the QA Shop home screen.

**Registration**
- Verify registration screen elements.
- Enter and validate registration details.
- Verify mandatory field validation.
- Verify invalid email validation.
- Verify country selection.
- Verify gender selection.
- Verify multiple shopping interest selections.
- Verify successful registration and profile summary.
- Check the current application's handling of nonnumeric phone values.

### Regression Tests

**Application navigation**

A navigation test file is present, with the scenario currently awaiting implementation.

**End-to-End Shopping Journey**

The framework contains an end-to-end test covering:

1. Verify the registration screen.
2. Enter shopper details.
3. Select country, gender, and shopping interests.
4. Submit registration and verify the profile summary.
5. Navigate to the shop.
6. Add Wireless Headphones, Smart Watch, and Running Shoes.
7. Open the cart and verify products and quantities.
8. Proceed to checkout.
9. Apply the `QA20` coupon and verify the displayed 20% discount.
10. Enter delivery address details.
11. Place the order.
12. Verify successful order confirmation and capture the order ID.

**Note:** These scenarios are implemented in the test source. Successful execution of the complete end-to-end journey should be confirmed through an actual test run before claiming it as a passing result.

## Prerequisites

Before running the framework, install:

- Node.js and npm
- Java Development Kit
- Android Studio
- Android SDK and Platform Tools
- An Android emulator or compatible Android test device

The currently configured execution target is:

| Setting | Value |
|---|---|
| Platform | Android |
| Device type | Emulator |
| Device name | Pixel 8 |
| OS version | 17 |
| Application package | `com.qademo.qashop` |
| Test directory | `./tests` |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/mrpathak20/Mobilewright-AI.git
```

### 2. Navigate to the project

```bash
cd Mobilewright-AI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Android SDK

Ensure the Android SDK is installed and configure the environment variables.

For macOS using Zsh:

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk

export PATH=$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH
```

To persist these settings, add them to your `~/.zshrc` file.

### 5. Start an Android emulator

Start your configured Android emulator through Android Studio.

Verify device connectivity:

```bash
adb devices
```

Ensure the required application is installed and its package ID matches the configuration.

**Application prerequisite:** The demo APK is not included in this repository. Obtain an authorised QA Shop application build separately before executing the tests.

## Execution Commands

Run all tests:

```bash
npm test
```

List available tests:

```bash
npm run test:list
```

Run smoke tests:

```bash
npm run test:smoke
```

Run regression tests:

```bash
npm run test:regression
```

Open the generated HTML report:

```bash
npm run report
```

## Reporting and Logging

The framework is configured with the Mobilewright HTML reporter.

Execution logs include timestamps and test-related messages to help track automation activity and investigate failures.

## Repository Structure and Contribution

The framework is organised to support maintainability and future enhancements.

Potential areas for further development include:

- Expanded application navigation coverage.
- Additional negative and boundary test scenarios.
- Enhanced failure diagnostics.
- Screenshots and execution evidence.
- CI/CD pipeline integration.
- AI-assisted test generation and execution enhancements.

## Current Project Status

The repository contains the initial framework implementation, page objects, reusable test data, smoke test scenarios, a shopping end-to-end test, and custom logging.

Features and test scenarios will continue to evolve as the framework develops.

## Author

## Author

**Priyanshu Pathak**  
Creator & Developer — Mobilewright AI

GitHub: [@mrpathak20](https://github.com/mrpathak20)  
Project Repository: [Mobilewright-AI](https://github.com/mrpathak20/Mobilewright-AI)

Built with a focus on scalable, maintainable, and intelligent native Android test automation using JavaScript and Mobilewright.

If you find this project useful, don't forget to ⭐ the repository!
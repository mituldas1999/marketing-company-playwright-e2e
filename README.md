# Marketing Company Website – E2E Testing with Playwright

## Project Overview

This project focuses on End-to-End (E2E) testing of a Marketing Company website using **Playwright** and **TypeScript**.

The goal is to validate website functionality, user interactions, navigation, forms, and overall application behavior through automated testing.

## Tech Stack

- **Automation Tool:** Playwright
- **Programming Language:** TypeScript
- **Test Framework:** Playwright Test
- **Browser Coverage:** Chromium, Firefox, WebKit
- **Version Control:** Git & GitHub
- **Reporting:** HTML Report

## Project Objectives

- Automate important website user journeys.
- Validate UI elements and functionality.
- Test navigation and page interactions.
- Verify form submissions and validations.
- Identify functional issues through automated tests.
- Generate test execution reports.

## Project Structure

```text
marketing-company-playwright-e2e/
│
├── tests/
│   └── example.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

*The structure may expand as additional test modules and Page Object Model (POM) components are implemented.*

## Installation & Setup

Clone the repository:

```bash
git clone https://github.com/mituldas1999/marketing-company-playwright-e2e.git
```

Navigate to the project:

```bash
cd marketing-company-playwright-e2e
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests in UI mode:

```bash
npx playwright test --ui
```

Run tests on a specific browser:

```bash
npx playwright test --project=chromium
```

View HTML test report:

```bash
npx playwright show-report
```

## Testing Scope

Planned test coverage includes:

- Homepage validation
- Navigation menu testing
- Page content verification
- Contact form validation
- Button and link functionality
- Responsive UI testing
- Cross-browser testing
- Error handling and negative scenarios

## Test Reporting

Playwright HTML reports are used to review:

- Passed test cases
- Failed test cases
- Execution duration
- Error details
- Screenshots and traces when configured

## Future Improvements

- Implement Page Object Model (POM).
- Add reusable test utilities.
- Integrate API testing.
- Add test data management.
- Configure GitHub Actions CI/CD.
- Improve test coverage and reporting.

## Author

**DAS MITUL**

SQA Engineer | Software Test Automation

GitHub: https://github.com/mituldas1999

---

*This is an ongoing automation testing portfolio project. Test coverage and framework capabilities will be expanded progressively.*

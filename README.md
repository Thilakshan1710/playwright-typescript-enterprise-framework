<p align="center">
  <img src="Playwright TypeScript Automation Framework.png" alt="Playwright TypeScript Enterprise Automation Framework banner presenting the project title and software test automation theme" width="100%">
</p>

# Playwright TypeScript Enterprise Automation Framework

<p align="center">
  <img src="https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white" />
  <img src="https://img.shields.io/badge/API_Testing-005571?logo=postman&logoColor=white" />
</p>

[![Playwright CI](https://github.com/Thilakshan1710/playwright-typescript-enterprise-framework/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/Thilakshan1710/playwright-typescript-enterprise-framework/actions/workflows/playwright.yml)

A scalable test automation framework built using **Playwright and TypeScript**, demonstrating UI automation, API testing, reusable architecture, cross-browser execution, schema validation, reporting, and CI/CD integration.

**Repository:** [playwright-typescript-enterprise-framework](https://github.com/Thilakshan1710/playwright-typescript-enterprise-framework)

## ⭐ Project Highlights

- End-to-end UI automation using Playwright and TypeScript.
- API testing covering CRUD operations and negative scenarios.
- Maintainable Page Object Model architecture.
- Reusable fixtures and environment-based configuration.
- Cross-browser testing with Chromium, Firefox, and WebKit.
- JSON Schema validation using AJV.
- Automated CI/CD execution using GitHub Actions.
- HTML and Allure test reporting.

## Project Overview

This project demonstrates a structured approach to modern software test automation, following reusable design principles and maintainable testing practices.

The framework combines UI and API automation with reusable components, environment configuration, test categorization, automated reporting, and GitHub Actions integration.

### Key Features

- Cross-browser UI automation using Chromium, Firefox, and WebKit.
- Page Object Model (POM) architecture.
- Reusable Playwright fixtures.
- UI smoke and regression test suites.
- API automation covering GET, POST, PUT, PATCH, and DELETE.
- JSON Schema validation using AJV.
- Environment-based configuration for QA and UAT.
- Allure and Playwright HTML reporting.
- Automated CI/CD execution using GitHub Actions.
- TypeScript static validation.

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| Page Object Model | Maintainable UI test architecture |
| AJV | JSON Schema validation |
| dotenv | Environment configuration |
| Allure | Test reporting |
| GitHub Actions | CI/CD automation |
| JSONPlaceholder | Public API test service |
| SauceDemo | UI automation practice application |

## Framework Architecture

```text
playwright-typescript-enterprise-framework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── fixtures/
│   ├── testFixtures.ts
│   └── apiFixtures.ts
│
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   └── CartPage.ts
│
├── tests/
│   ├── api/
│   │   ├── posts.spec.ts
│   │   └── saucedemo-connectivity.spec.ts
│   ├── login.spec.ts
│   ├── products.spec.ts
│   └── smoke.spec.ts
│
├── test-data/
│   ├── users.json
│   └── schemas/
│       └── post.schema.json
│
├── utils/
│   ├── api/
│   │   ├── ApiClient.ts
│   │   └── SchemaValidator.ts
│   └── env.ts
│
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Test Coverage

### 1. UI Automation

Application under test: [SauceDemo](https://www.saucedemo.com/)

Current automated scenarios include:

- Login with valid credentials.
- Login with invalid credentials.
- Locked-out user validation.
- Products page verification.
- Add products to shopping cart.
- Shopping cart verification.

**Design approach:**
- Page Object Model.
- Reusable page methods.
- Custom fixtures.
- Test data separation.
- Tag-based test execution.

### 2. API Automation

API test service: [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

Current API scenarios include:

| Method | Test scenario |
|---|---|
| GET | Retrieve an existing post |
| POST | Create a simulated post |
| PUT | Update a post |
| PATCH | Partially update a post |
| DELETE | Delete a post |
| GET | Validate non-existing resource |
| GET | Validate invalid endpoint |
| POST | Validate empty request |
| GET | Check response time |
| Schema | Validate response against JSON Schema |

Additional coverage includes negative schema validation.

**Note:** JSONPlaceholder simulates write operations. POST, PUT, PATCH, and DELETE requests do not persist changes to its underlying data.

### 3. Test Categorization

Tests are organized using Playwright tags.

| Category | Execution command |
|---|---|
| Smoke | `npm run test:smoke` |
| Regression | `npm run test:regression` |
| API | `npm run test:api` |

### 4. Cross-Browser Testing

The framework supports:

- Chromium
- Firefox
- WebKit

UI tests are configured to execute across all three browser projects.

## Environment Configuration

The framework supports environment-based execution using dotenv.

Create the following local environment files:

**.env.qa**

```env
BASE_URL=https://www.saucedemo.com
ENV=QA
API_BASE_URL=https://jsonplaceholder.typicode.com
```

**.env.uat**

```env
BASE_URL=https://www.saucedemo.com
ENV=UAT
API_BASE_URL=https://jsonplaceholder.typicode.com
```

These are local configuration examples. Both environments currently point to the same demonstration application and API service.

Environment files are excluded from Git to avoid committing local configuration.

## Installation and Setup

### Prerequisites

- Node.js 22 or later
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/Thilakshan1710/playwright-typescript-enterprise-framework.git
```

```bash
cd playwright-typescript-enterprise-framework
```

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install
```

Create `.env.qa` and `.env.uat` using the configuration examples above.

## Test Execution

### Execute all tests

```bash
npm test
```

### Execute UI tests

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Execute API tests

```bash
npm run test:api
```

### Execute smoke tests

```bash
npm run test:smoke
```

### Execute regression tests

```bash
npm run test:regression
```

### Execute tests against environments

```bash
npm run test:qa
npm run test:uat
```

### Execute headed tests

```bash
npm run test:headed
```

### Run TypeScript validation

```bash
npm run typecheck
```

## Test Reporting

### Playwright HTML Report

```bash
npm run report
```

### Allure Report

Generate the report:

```bash
npm run allure:generate
```

Open the generated report:

```bash
npm run allure:open
```

Alternatively:

```bash
npm run allure:serve
```

Reports and test results are also uploaded as GitHub Actions artifacts.

## CI/CD Integration

The project uses GitHub Actions for automated test execution.

Workflow file:

`.github/workflows/playwright.yml`

### Pipeline stages

1. TypeScript validation.
2. Chromium UI automation.
3. Firefox UI automation.
4. WebKit UI automation.
5. API automation.
6. Allure report generation.
7. Test report artifact uploads.

The workflow runs on pushes and pull requests targeting the `main` branch, and also supports manual execution.

**Latest verified milestone:** GitHub Actions workflow run #12 completed successfully, generating 12 reporting artifacts.

[View GitHub Actions](https://github.com/Thilakshan1710/playwright-typescript-enterprise-framework/actions)

## Current Execution Results

Previously verified local results:

| Test suite | Executions | Result |
|---|---:|---|
| Smoke tests | 9 | Passed |
| Regression tests | 18 | Passed |
| API tests | 11 | Passed |
| TypeScript validation | — | Passed |

These are recorded results from earlier local executions, not a claim that every run will produce the same results.

## Future Enhancements

Planned improvements:

- Authentication and API token management.
- Advanced API request and response validation.
- Data-driven testing enhancements.
- Additional UI test scenarios.
- Improved test logging and diagnostics.
- Parallel execution optimization.
- Docker-based test execution.
- Enhanced test metrics and reporting.
- Integration with additional CI/CD platforms.

## 📊 Test Execution Reports

### Playwright HTML Report Overview
[The Playwright HTML report displays 32 passed tests and no failed, flaky, or skipped tests. The open login.spec.ts section lists successful and unsuccessful SauceDemo login checks across Chromium, Firefox, and WebKit, including tags for smoke and regression. The report header reads All 32, Passed 32, Failed 0, Flaky 0, Skipped 0, and the page has a light gray interface with green checkmarks for completed tests.](screenshots/test-report-overview.png)

### Passed Test Cases
[Playwright HTML report showing a browser test results page with the API tests group expanded. Green checkmarks identify 11 passed JSONPlaceholder Posts API tests, including GET Retrieve a single post, POST Create a new post, PUT Update an entire post, PATCH Update selected post fields, and DELETE Delete a post. Response times appear beside each test; the page has a light gray background and an expanded api saucedemo-connectivity-tests spec below.](screenshots/passed-test-cases.png)

### Test Execution Details
[Playwright report showing a passed PATCH API test titled PATCH - Update selected post fields, with the request endpoint, 908 millisecond duration, test steps, and executed-in-worker status](screenshots/test-execution-details.png)

## Author

**Thilakshan Balachandran**

Software Quality Assurance Engineer | Test Automation Engineer

Interested in building maintainable automation frameworks, improving software quality, and strengthening continuous testing practices.

- GitHub: [Thilakshan1710](https://github.com/Thilakshan1710)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/thilakshan-balachandran-704baa153/)

---

*This repository is a hands-on automation engineering portfolio project demonstrating practical UI testing, API testing, framework design, and CI/CD practices.*

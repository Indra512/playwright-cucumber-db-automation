# Playwright + TypeScript + Cucumber – Database Automation Framework

## 📌 Overview

This repository contains a **production-ready database automation testing framework** built using:

- **Playwright** – test execution ecosystem
- **TypeScript** – type safety & maintainability
- **Cucumber (BDD)** – business-readable test scenarios
- **SAP HANA Client** – database connectivity
- **Allure** – rich test reporting
- **Winston** – centralized logging

The framework is designed to be **simple to use, easy to extend, and suitable for real enterprise projects**.

---

## 🎯 Why This Framework

- Separate DB automation from UI tests
- Perform DB setup, cleanup, and validation
- Reusable DB utilities & repositories
- Clean BDD-style tests
- CI/CD ready
- Easy to plug into existing projects

---

## 🏗️ Project Structure

```
playwright-cucumber-db-automation
│
├── helpers
│   ├── db
│   │   ├── hanaClient.ts          # DB connection manager (singleton)
│   │   ├── dbExecutor.ts          # SQL execution utility
│   │   └── repositories
│   │       ├── userRepository.ts  # Business-level DB operations
│   │
│   ├── env
│   │   └── db.env.ts              # Environment-based DB config
│   │
│   └── util
│       ├── logger.ts              # Winston logger
│       └── allureEnv.ts           # Allure environment metadata
│
├── tests
│   └── db
│       ├── features               # Gherkin feature files
│       ├── steps                  # Step definitions
│       └── hooks                  # Cucumber hooks
│
├── allure-results                 # Allure raw results (gitignored)
├── allure-report                  # Generated Allure report (gitignored)
├── .env.example                   # Environment variable template
├── cucumber.js                    # Cucumber configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Scripts & dependencies
└── README.md
```

---

## 🧰 Tech Stack

| Tool | Purpose |
|----|--------|
| Playwright | Test runner & ecosystem |
| Cucumber | BDD test execution |
| TypeScript | Type safety |
| SAP HANA Client | Database connectivity |
| Winston | Logging |
| Allure | Test reporting |
| dotenv | Environment configuration |

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/<your-username>/playwright-cucumber-db-automation.git
cd playwright-cucumber-db-automation
```

### 2️⃣ Install Dependencies

```bash
npm install
```

---

## 🔐 Environment Configuration

Create a `.env` file at the project root using the template below.

### `.env.example`
```env
DB_SERVER=xxxx.hanacloud.ondemand.com:443
DB_USER=your_db_user
DB_PASSWORD=your_db_password
LOG_LEVEL=info
```

➡️ Copy it:
```bash
cp .env.example .env
```

⚠️ **Never commit `.env` to version control**

---

## ⚙️ Framework Configuration

### TypeScript

- Path aliases configured in `tsconfig.json`
- Strict mode enabled

### Cucumber

Configured via `cucumber.js`:
- Loads TypeScript using `ts-node`
- Executes DB feature files
- Generates Allure results

---

## 🧪 Writing Tests

### Feature File Example

```gherkin
Feature: User cleanup in database

  Scenario: Delete draft user by ID
    Given I delete user draft with id "12345"
```

### Step Definition Example

```ts
import { Given } from '@cucumber/cucumber';
import { UserRepository } from '../../../helpers/db/repositories';

Given('I delete user draft with id {string}', async (id: string) => {
  await UserRepository.deleteDraftById(id);
});
```

---

## 🗄️ Database Layer Design

### HanaDBClient
- Singleton connection manager
- One DB connection per test run

### DBExecutor
- Centralized SQL execution
- Handles logging and error propagation

### Repository Pattern
- Business-level DB operations
- Keeps step definitions clean

---

## 📝 Logging

- Implemented using **Winston**
- Logs to console and file
- Configurable log levels via `.env`

Example log output:

```text
2026-01-20 14:10:01 [info] DB connection established
2026-01-20 14:10:02 [info] Deleting user draft with ID: 12345
2026-01-20 14:10:03 [info] Query executed successfully
```

---

## 📊 Allure Reporting

### Generate & View Report

```bash
npm run test:db:report
```

This will:
1. Execute DB tests
2. Generate Allure results
3. Open HTML report in browser

### Allure Features

- Feature & scenario view
- Environment details

---

## ▶️ Available Scripts

```json
"test:db": "cucumber-js",
"allure:generate": "allure generate allure-results --clean -o allure-report",
"allure:open": "allure open allure-report",
"test:db:report": "npm run test:db && npm run allure:generate && npm run allure:open"
```

---

## 🔒 Best Practices Followed

- Secure environment handling
- No hardcoded credentials
- Separation of concerns
- Reusable DB utilities
- Clean BDD scenarios
- CI/CD friendly

---

## 🛣️ Future Enhancements

- Transaction rollback per scenario
- DB assertions library
- Multi-database support
- UI + DB hybrid validation
- GitHub Actions CI pipeline

---

## 👤 Author

**Indra Prajapati**  
Senior Test Automation Engineer

---

## ⭐ Support

If this framework helps you, consider giving the repository a ⭐
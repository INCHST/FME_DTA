# DTA Cypress Project

## Overview
This project contains end-to-end tests for the DTA application using Cypress. The tests cover various functionalities including user login, session management, audit logs, and messaging.

## Project Structure
```
dta-cypress-project
├── cypress
│   ├── e2e
│   │   └── dtaOperations.cy.js
│   ├── fixtures
│   │   └── fmeDta.json
│   └── support
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
├── cypress.env.json
├── .gitignore
└── README.md
```

## Setup Instructions
1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd dta-cypress-project
   ```

2. **Install dependencies**:
   Make sure you have Node.js installed. Then run:
   ```bash
   npm install
   ```

3. **Run the tests**:
   You can run the tests using the following command:
   ```bash
   npx cypress open
   ```
   This will open the Cypress Test Runner where you can select and run your tests.

## Usage
- The main test file is located at `cypress/e2e/dtaOperations.cy.js`. This file contains multiple test cases that interact with the DTA application.
- Test data is stored in `cypress/fixtures/fmeDta.json`, which is used by the test scripts to simulate user interactions.

## Dependencies
- **Cypress**: The primary framework used for end-to-end testing.
- Additional libraries or plugins may be specified in `package.json` for enhanced testing capabilities.

## Environment Variables
Sensitive information such as API keys or credentials should be stored in `cypress.env.json` to avoid hardcoding them in the test files.

## Git Ignore
The `.gitignore` file is configured to exclude files and directories that should not be tracked by Git, such as `node_modules` and logs.

## Contribution
Feel free to contribute to this project by submitting issues or pull requests. Ensure that your code adheres to the project's coding standards and includes appropriate tests.
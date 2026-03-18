// This file is used to set up global configurations and behaviors for Cypress tests. 
// It can include hooks and configurations that apply to all tests in the project.

Cypress.on('uncaught:exception', (err, runnable) => {
    // Prevent Cypress from failing the test on uncaught exceptions
    return false;
});

// You can add global configurations or hooks here
beforeEach(() => {
    // Code to run before each test
});
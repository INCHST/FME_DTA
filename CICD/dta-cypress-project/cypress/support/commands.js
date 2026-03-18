// This file is used to define custom commands for Cypress. 
// You can add reusable functions here to simplify your test scripts. 

Cypress.Commands.add('login', (email, password) => {
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();
});

Cypress.Commands.add('logout', () => {
    cy.get('.profile-option').click();
    cy.get('.logout-button').click();
});
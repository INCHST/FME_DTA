describe('DTA Login, Usersflow', () => {
    beforeEach(() => {
        cy.visit('/')
        // cy.get(fmeDta.emailField).type(fmeDta.email)
        // cy.get(fmeDta.passwordField).type(fmeDta.password)
        // cy.get(fmeDta.loginButton).click()
    })

    it('should login with valid credentials', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.togglePasswordButton).should('be.visible');
            cy.get(fmeDta.forgotPasswordLink).should('be.visible');
            cy.get(fmeDta.loginButton).click();
            cy.wait(500);
            cy.get(fmeDta.headers1).should('be.visible');
            cy.get(fmeDta.dashboard).should('be.visible');
            cy.get(fmeDta.logo).should('be.visible');
            cy.get(fmeDta.profileOption).should('be.visible').click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })
    it('login with invalid credentials should show error message', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type('invalid@example.com');
            cy.get(fmeDta.passwordField).type('invalidPassword');
            cy.get(fmeDta.togglePasswordButton).should('be.visible');
            cy.get(fmeDta.forgotPasswordLink).should('be.visible');
            cy.get(fmeDta.loginButton).click();
            cy.get(fmeDta.invalidInputMessage).should('be.visible')
            
        })
    })
})
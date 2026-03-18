describe('DTA Login, Usersflow', () => {
    beforeEach(() => {
        cy.visit('/')
    })
    it('session page', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(500);
            cy.get(fmeDta.headers1).should('be.visible');
            cy.get(fmeDta.dashboard).should('be.visible');
            // Navigate to Institutions page - hover over Programs menu
            cy.contains('Operations', { timeout: 5000 }).scrollIntoView().trigger('mouseover');
            cy.contains('Sessions', { timeout: 5000 }).should('be.visible').click();
            cy.get(fmeDta.dateHeader).should('be.visible');
            cy.get(fmeDta.todayHeader).should('be.visible');
            // Click on day range dropdown and select "Last 7 Days"
            cy.get(fmeDta.dayRangeOption).should('be.visible').click();
            cy.contains('Last 7 days', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500);
            // reopen dropdown and click second option (index 1)
            // reopen dropdown and select "Last week" by visible text
            cy.get(fmeDta.dayRangeOption).should('be.visible').click();
            cy.contains('Last week', { timeout: 5000 }).should('be.visible').click();
            cy.get(fmeDta.dayRangeOption).should('be.visible').click();
            cy.wait(500);
            cy.contains('Last month', { timeout: 5000 }).should('be.visible').click();
            cy.get(fmeDta.dayRangeOption).should('be.visible').click();
            cy.contains('Last year', { timeout: 5000 }).should('be.visible').click();
            cy.get(fmeDta.sessionExportTab).should('be.visible');
            cy.get(fmeDta.sessionAllBody).should('be.visible');

            cy.get(fmeDta.addSessionTab).should('be.visible').click();
            cy.get(fmeDta.sessionTitleInput).should('be.visible').type('Test Session');
            cy.get(fmeDta.sessionAllDayToggle).should('be.visible').click();
            cy.get(fmeDta.sessionDoNotRepeatToggle).should('be.visible').click();
            cy.get(fmeDta.sessionDateInput).should('be.visible');
            cy.get(fmeDta.sessionStartTimeInput).should('be.visible');
            cy.get(fmeDta.sessionEndTimeInput).should('be.visible');
            cy.get(fmeDta.sessionTypeDropdown).should('be.visible');
            cy.get(fmeDta.addparticipantDropdown).should('be.visible');
            cy.get(fmeDta.locationTypeDropdown, { timeout: 5000 }).scrollIntoView().should('be.visible');
            cy.get(fmeDta.meetingLinkInput).should('be.visible');
            cy.get(fmeDta.sessionDescriptionTextarea).should('be.visible');
            cy.get(fmeDta.reminderDropdown).should('be.visible');
            cy.get(fmeDta.saveSessionButton).should('be.visible');
            cy.get(fmeDta.cancelSessionButton).should('be.visible').click();
            cy.get(fmeDta.sessionExportTab).should('be.visible').click();
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })
    it('Audit Log page', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(500);
            cy.get(fmeDta.headers1).should('be.visible');
            cy.get(fmeDta.dashboard).should('be.visible');
            // Navigate to Institutions page - hover over Programs menu
            cy.contains('Operations', { timeout: 5000 }).scrollIntoView().trigger('mouseover');
            cy.contains('Audit Log', { timeout: 5000 }).should('be.visible').click();
            cy.get(fmeDta.auditLogHeader).should('be.visible');
            cy.get(fmeDta.auditLogSearchInput).should('be.visible');
            cy.get(fmeDta.auditLogDateStampHeader).should('be.visible');
            cy.get(fmeDta.auditLogDoneByHeader).should('be.visible');
            cy.get(fmeDta.auditLogActionHeader).should('be.visible');
            cy.get(fmeDta.auditLogAffectedUserHeader).should('be.visible');
            cy.get(fmeDta.auditLogDescriptionHeader).should('be.visible');
            cy.get(fmeDta.auditLogNextButton).scrollIntoView().should('not.be.disabled').click();
            cy.get(fmeDta.auditLogPrevButton).scrollIntoView().should('not.be.disabled').click();
            cy.get(fmeDta.auditLogRowsPerPageDropdown).select('100');
            cy.get(fmeDta.auditLogRowsPerPageDropdown).select('50');
            cy.get(fmeDta.auditLogRowsPerPageDropdown).select('25');
            cy.get(fmeDta.auditLogRowsPerPageDropdown).select('10');
            cy.get(fmeDta.auditLogFromDateInput).should('be.visible');
            cy.get(fmeDta.auditLogToDateInput).should('be.visible');
            cy.get(fmeDta.exportButton).should('be.visible').click();
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })
    it('Messages page', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(500);
            cy.get(fmeDta.headers1).should('be.visible');
            cy.get(fmeDta.dashboard).should('be.visible');
            // Navigate to Institutions page - hover over Programs menu
            cy.contains('Operations', { timeout: 5000 }).scrollIntoView().trigger('mouseover');
            cy.contains('Messages', { timeout: 5000 }).should('be.visible').click();
            cy.get(fmeDta.messageSearchInput).should('be.visible');
            cy.get(fmeDta.allMessagesTab).should('be.visible').click();
            cy.get(fmeDta.unreadMessagesTab).should('be.visible').click();
            cy.get(fmeDta.groupMessagesTab).should('be.visible').click();
            cy.get(fmeDta.newMessageButton).scrollIntoView().should('be.visible').click();
            cy.get(fmeDta.cancelNewMessageButton).should('be.visible').click();
            cy.get(fmeDta.newGroupMessageButton).should('be.visible').click();
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })
})

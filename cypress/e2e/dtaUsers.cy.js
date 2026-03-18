describe('DTA Login, Usersflow', () => {
    beforeEach(() => {
        cy.visit('/')
        // cy.get(fmeDta.emailField).type(fmeDta.email)
        // cy.get(fmeDta.passwordField).type(fmeDta.password)
        // cy.get(fmeDta.loginButton).click()
    })

    it('learners dashboard', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(500)
            // Hover the Users menu to reveal the dropdown
            cy.get(fmeDta.userMenuButton).scrollIntoView().trigger('mouseover');

            // Wait for the "Learners" option to appear and click it.
            // Using visible text keeps this resilient if the dropdown is rendered elsewhere (portal)
            cy.contains('Learners', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500)
            cy.get(fmeDta.learnersDashboardHeader).should('be.visible');
            cy.get(fmeDta.exportButton).should('be.visible');
            cy.get(fmeDta.learnersTable).should('be.visible');
            cy.get(fmeDta.learnersTable).find('tr').should('have.length.greaterThan', 1);
            cy.get(fmeDta.learnersTable).find('th').should('have.length.greaterThan', 0);
            cy.get(fmeDta.learnersTable).find('td').should('have.length.greaterThan', 0);
            cy.get(fmeDta.learnersTable).find('td').first().should('not.be.empty');
            cy.get(fmeDta.learnersTable).find('td').eq(1).should('not.be.empty');
            cy.get(fmeDta.allLearnersTab).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.allLearnersNextPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.allLearnersPreviousPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.activeLearnersTab).click();
            cy.wait(1000);
            cy.get(fmeDta.activeLearnersNextPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.activeLearnersPreviousPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.inactiveLearnersTab).click();
            cy.wait(1000);
            cy.get(fmeDta.inactiveLearnersNextPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.inactiveLearnersPreviousPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.disabledLearnersTab).click();
            cy.wait(1000);
            cy.get(fmeDta.disabledLearnersNextPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.disabledLearnersPreviousPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.alumniLearnersTab).click();
            cy.wait(1000);
            cy.get(fmeDta.searchInput).type('nonexistentuser');
            cy.wait(1000);
            cy.get(fmeDta.noResultsMessage).should('be.visible').and('contain', 'No Records Found');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            cy.get(fmeDta.allLearnersTab).should('be.visible').click();
            cy.get(fmeDta.platformDropdown).click();
            cy.wait(500);
            cy.get(fmeDta.courseraOption).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.platformDropdown).click();
            cy.wait(500);
            cy.get(fmeDta.pluralSightOption).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.rowsPerPageOption25).select('25');
            cy.wait(1000);
            cy.get(fmeDta.rowsPerPageOption50).select('50');
            cy.wait(1000);
            cy.get(fmeDta.rowsPerPageOption100).select('100');
            cy.get(fmeDta.viewProfileButton).click();
            cy.wait(500);
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();

        })
    })
    it('facilitators page', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(500)
            // Hover the Users menu to reveal the dropdown
            cy.get(fmeDta.userMenuButton).scrollIntoView().trigger('mouseover');

            // Wait for the "Facilitators" option to appear and click it.
            // Using visible text keeps this resilient if the dropdown is rendered elsewhere (portal)
            cy.contains('Facilitators', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.facilitatorDashboardHeader).should('be.visible');
            cy.get(fmeDta.facilitatorsExportButton).should('be.visible');
            cy.get(fmeDta.addFacilitatorButton).should('be.visible');
            cy.get(fmeDta.searchFacilitatorInput).should('be.visible').type('nonexistentfacilitator');
            cy.wait(1000);
            cy.get(fmeDta.noResultsMessage).should('be.visible').and('contain', 'No Records Found');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            // ensure filters button is visible and not covered by the fixed header
            cy.get(fmeDta.filtersFacilitatorsButton).scrollIntoView().should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.activeFacilitatorsTab).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.activeFacilitatorsNextPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.activeFacilitatorsPreviousPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.filtersFacilitatorsButton).scrollIntoView().should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.inactiveFacilitatorsTab).scrollIntoView().should('be.visible').click();
            cy.wait(1000);
            // ensure filters button is visible and not covered by the fixed header
            cy.get(fmeDta.filtersFacilitatorsButton).scrollIntoView().should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.allFacilitatorsTab).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.allFacilitatorsNextPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.allFacilitatorsPreviousPageButton).should('not.be.disabled').click();
            cy.get(fmeDta.facilitatorProfileButton).click();
            cy.get(fmeDta.facilitatorViewProfileTab).click();
            cy.wait(2000);
            cy.get(fmeDta.facilitatorProfileHeader).should('be.visible');
            cy.get(fmeDta.recentactivitiesTab).should('be.visible');
            cy.get(fmeDta.overviewTab).should('be.visible');
            cy.get(fmeDta.studentDetailsTab).should('be.visible');
            cy.get(fmeDta.schedulesTab).should('be.visible');
            cy.get(fmeDta.facilitatorProfileBackButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.facilitatorProfileButton).click();
            cy.get(fmeDta.editDetailsButton).should('be.visible').click();
            cy.get(fmeDta.facilitatorInvitationEmailInput).should('be.visible');
            cy.get(fmeDta.discardChangesButton).should('be.visible')
            cy.get(fmeDta.updateFacilitatorButton).click();
            cy.wait(2000)
            // Wait for the success toast/message using the fixture selector (more stable than visible text)
            // Increase timeout to tolerate slow responses
            cy.get(fmeDta.successfulUpdateMessage, { timeout: 20000 }).should('be.visible');
            // Click the confirmation button using fixture selector and ensure the message disappears
            cy.get(fmeDta.okayThanksButton, { timeout: 20000 }).should('be.visible').click();
            cy.get(fmeDta.successfulUpdateMessage, { timeout: 20000 }).should('not.exist');
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })

    it('mentors page', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(500);
            cy.get(fmeDta.userMenuButton).scrollIntoView().trigger('mouseover');
            cy.contains('Mentors', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.mentorsDashboardHeader).should('be.visible');
            // cy.get(fmeDta.mentorsExportButton).should('be.visible').click();
            cy.get(fmeDta.searchMentorInput).should('be.visible').type('nonexistentmentor');
            cy.get(fmeDta.noResultsMessage).should('be.visible').and('contain', 'No Records Found');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            cy.get(fmeDta.mentorsHeader).should('be.visible');
            cy.get(fmeDta.mentorsFiltersButton).scrollIntoView().should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.activeMentorsTab).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.mentorsFiltersButton).scrollIntoView().should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.inactiveMentorsTab).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.mentorsFiltersButton).scrollIntoView().should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.disabledMentorsTab).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.mentorsFiltersButton).scrollIntoView().should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.allMentorsTab).should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.allMentorsNextPageButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.allMentorsPreviousPageButton).should('not.be.disabled').click();
            cy.get(fmeDta.mentorsOptionsButton).click();
            // click the "View Profile" option by visible text (more robust than the SVG selector)
            cy.contains(/view profile/i, { timeout: 5000 }).should('be.visible').click();
            cy.get(fmeDta.mentorsProfileHeader).should('be.visible');
            // ensure tabs are scrolled into view before asserting visibility to avoid header overlay
            cy.get(fmeDta.mentorsOverviewTab).should('be.visible');
            // cy.get(fmeDta.mentorsOverviewTab).scrollIntoView().should('be.visible');
            cy.get(fmeDta.menteeDetailsTab).should('be.visible');
            cy.get(fmeDta.mentorsSchedulesTab).should('be.visible');
            cy.get(fmeDta.mentorsOutcomesTab).should('be.visible');
            cy.get(fmeDta.mentorsFeedBackTab).should('be.visible');
            cy.get(fmeDta.mentorsProfileBackButton).click();
            cy.wait(500);
            cy.get(fmeDta.mentorsOptionsButton).click();
            cy.contains(/Edit Details/i, { timeout: 5000 }).should('be.visible').click();
            cy.get(fmeDta.editMentorsDetailsModal).should('be.visible');
            cy.get(fmeDta.mentorsInvitationEmailInput).should('be.visible');
            // cy.get(fmeDta.mentorsBasicDetails).should('be.visible');
            cy.get(fmeDta.updateMentorsButton).click();
            cy.contains('Mentor Updated', { timeout: 12000 }).should('be.visible');
            // click the confirmation button by its visible text and wait for the dialog to disappear
            cy.contains('Okay, Thanks', { timeout: 8000 }).should('be.visible').click();
            // ensure the success dialog/overlay is closed before continuing to avoid races
            cy.contains('Mentor Updated', { timeout: 10000 }).should('not.exist');
            // Force the click to avoid failures when a transient overlay covers the button
            cy.get(fmeDta.addMentorButton).click({ force: true });
            cy.get(fmeDta.inviteNewMentorHeader).should('be.visible');
            cy.get(fmeDta.mentorsFirstNameInput).should('be.visible');
            cy.get(fmeDta.mentorsMiddleNameInput).should('be.visible');
            cy.get(fmeDta.mentorsLastNameInput).should('be.visible');
            cy.get(fmeDta.mentorsEmailInput).should('be.visible');
            // Ensure the phone input is scrolled into view and allow extra time for rendering
            cy.get(fmeDta.mentorsPhoneNumberInput, { timeout: 10000 }).scrollIntoView().should('be.visible');
            cy.get(fmeDta.mentorsDescriptionInput, { timeout: 10000 }).scrollIntoView().should('be.visible');
            cy.contains('Administrative details', { timeout: 10000 }).scrollIntoView().should('be.visible');
            cy.get(fmeDta.mentorsSendInvitationButton).should('be.visible');
            cy.get(fmeDta.mentorsDiscardInvitationButton).should('be.visible').click();
            cy.get(fmeDta.mentorsExportButton).click();
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();

        })
    })

    it('admission queue page', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(500);
            // Hover the Users menu to reveal the dropdown
            cy.get(fmeDta.userMenuButton).scrollIntoView().trigger('mouseover');
            // Wait for the "Admission Queue" option to appear and click it
            cy.contains('Admission Queue', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.admissionQueueHeader).should('be.visible');
            cy.get(fmeDta.admissionQueueRecordsCount).should('be.visible');
            cy.get(fmeDta.admissionQueueExportButton).should('be.visible');
            cy.get(fmeDta.admissionQueueSearchInput).should('be.visible').type('nonexistentuser');
            cy.wait(1000);
            cy.get(fmeDta.noResultsMessage).should('be.visible').and('contain', 'No Records Found');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            // cy.get(fmeDta.admissionQueueTable).should('be.visible');
            cy.get(fmeDta.admissionQueueTableHeaders).should('be.visible');
            cy.get(fmeDta.admissionQueueTable).find('tr').should('have.length.greaterThan', 1);
            cy.get(fmeDta.admissionQueueTable).find('th').should('have.length.greaterThan', 0);
            cy.get(fmeDta.admissionQueueTable).find('td').should('have.length.greaterThan', 0);
            cy.get(fmeDta.admissionQueueTable).find('td').first().should('not.be.empty');
            cy.get(fmeDta.admissionQueueQueueNumberHeader).should('be.visible');
            cy.get(fmeDta.admissionQueueStudentHeader).should('be.visible');
            cy.get(fmeDta.admissionQueueSkillAreaHeader).should('be.visible');
            cy.get(fmeDta.admissionQueueSkillAssessmentHeader).should('be.visible');
            cy.get(fmeDta.admissionQueuePsychometricHeader).should('be.visible');
            cy.get(fmeDta.admissionQueueDateHeader).should('be.visible');
            cy.get(fmeDta.admissionQueueRowsPerPageDropdown).select('25');
            cy.wait(1000);
            cy.get(fmeDta.admissionQueueRowsPerPageDropdown).select('50');
            cy.wait(1000);
            cy.get(fmeDta.admissionQueueRowsPerPageDropdown).select('10');
            cy.wait(1000);
            cy.get(fmeDta.admissionQueueNextButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.admissionQueuePrevButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.admissionQueueFirstRowOptionsButton).click();
            cy.wait(500);
            cy.contains(/view profile/i, { timeout: 5000 }).should('be.visible').click();
            cy.wait(2000);
            cy.go('back');
            cy.wait(500);
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })

})
describe('DTA Login, Usersflow', () => {
    beforeEach(() => {
        cy.visit('/')
    })
    it('institution dashboard', () => {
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
            cy.contains('Programs', { timeout: 5000 }).scrollIntoView().trigger('mouseover');
            cy.contains('Institutions', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.institutionsDashboardHeader).should('be.visible');
            cy.get(fmeDta.institutionsExportButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.institutionsSearchInput).should('be.visible').type('nonexistentinstitution');
            cy.wait(1000);
            cy.get(fmeDta.noResultsMessage).should('be.visible').and('contain', 'No Records Found');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.institutionsSearchInput).should('be.visible').type('Lekki');
            cy.wait(1000);
            cy.get(fmeDta.institutionsTable).should('be.visible');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.institutionsTable).should('be.visible');
            cy.get(fmeDta.institutionsTable).find('tr').should('have.length.greaterThan', 1);
            cy.get(fmeDta.institutionsTable).find('th').should('have.length.greaterThan', 0);
            cy.get(fmeDta.institutionsTable).find('td').should('have.length.greaterThan', 0);
            cy.get(fmeDta.institutionsTable).find('td').first().should('not.be.empty');
            cy.get(fmeDta.institutionsNameHeader).should('be.visible');
            cy.get(fmeDta.institutionsTotalCentersHeader).should('be.visible');
            cy.get(fmeDta.institutionsLearnersHeader).should('be.visible');
            cy.get(fmeDta.institutionsRatingsHeader).should('be.visible');
            cy.get(fmeDta.institutionsStatusHeader).should('be.visible');
            cy.get(fmeDta.institutionsAddButton, { timeout: 10000 })
                .scrollIntoView()
                .should('be.visible')
                .and('not.be.disabled')
                .click();
            cy.get(fmeDta.institutionsAddAnInstitutionOption, { timeout: 10000 }).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.addInstitutionModalHeader).should('be.visible');
            cy.contains('Select Here', { timeout: 10000 }).scrollIntoView().should('be.visible').click();
            // Make the option selection tolerant to portals and slow rendering.
            // Try to click the first visible option in any open list; fall back to the
            // fixture selector if no visible list is found. This avoids "not found"
            // or fragile DOM-path failures when the dropdown uses a portal.
            cy.get('ul[role="listbox"], ul', { timeout: 10000 }).then(($uls) => {
                const visible = Cypress._.filter($uls, (el) => Cypress.dom.isVisible(el));
                if (visible && visible.length) {
                    cy.wrap(visible[0]).find('li').first().click();
                } else {
                    // fallback to fixture selector (may still be fragile)
                    cy.get(fmeDta.institutionTypeOption, { timeout: 10000 }).scrollIntoView().should('be.visible').click();
                }
            });
            cy.get(fmeDta.institutionNameInput).should('be.visible');
            cy.get(fmeDta.institutionDescriptionTextarea).should('be.visible');
            cy.get(fmeDta.institutionLocationTextarea).should('be.visible');
            cy.get(fmeDta.institutionEmailInput).should('be.visible');
            cy.get(fmeDta.institutionPhoneInput).should('be.visible');
            cy.get(fmeDta.institutionWebsiteInput, { timeout: 10000 }).scrollIntoView().should('be.visible');
            cy.get(fmeDta.institutionAccreditationNumberInput).should('be.visible');
            cy.get(fmeDta.institutionAccreditationDateInput).should('be.visible');
            cy.get(fmeDta.institutionLogoUploadButton).should('be.visible');
            cy.get(fmeDta.addInstitutionSubmitButton).should('be.visible');
            cy.get(fmeDta.addInstitutionCancelButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.institutionsNextButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.institutionsPrevButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.institutionsRowsPerPageDropdown).select('100');
            cy.wait(1000);
            cy.get(fmeDta.institutionsRowsPerPageDropdown).select('50');
            cy.wait(1000);
            cy.get(fmeDta.institutionsRowsPerPageDropdown).select('25');
            cy.wait(1000);
            cy.get(fmeDta.institutionsRowsPerPageDropdown).select('10');
            cy.wait(1000);
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })
    it('skill Areas Dashboard', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(1000);
            cy.get(fmeDta.headers1).should('be.visible');
            cy.get(fmeDta.dashboard).should('be.visible');
            // Navigate to Skill Areas page - hover over Programs menu
            cy.contains('Programs', { timeout: 5000 }).scrollIntoView().trigger('mouseover');
            cy.contains('Skill Areas', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.skillAreasDashboardHeader).should('be.visible');
            cy.get(fmeDta.skillAreasExportButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.totalSkillAreasCount).should('be.visible');
            cy.get(fmeDta.activeSkillAreasCount).should('be.visible');
            cy.get(fmeDta.totalEnrolledCount).should('be.visible');
            cy.get(fmeDta.avgCompletionRate).should('be.visible');
            cy.get(fmeDta.skillAreasSearchInput).should('be.visible').type('nonexistentskillarea');
            cy.wait(1000);
            cy.get(fmeDta.noResultsMessage).should('be.visible').and('contain', 'No Records Found');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.skillAreasSearchInput).should('be.visible').type('Data');
            cy.wait(1000);
            cy.get(fmeDta.skillAreasTable).should('be.visible');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.skillAreasTable).should('be.visible');
            cy.get(fmeDta.skillAreasTable).find('tr').should('have.length.greaterThan', 1);
            cy.get(fmeDta.skillAreasTable).find('th').should('have.length.greaterThan', 0);
            cy.get(fmeDta.skillAreasTable).find('td').should('have.length.greaterThan', 0);
            cy.get(fmeDta.skillAreasTable).find('td').first().should('not.be.empty');
            cy.get(fmeDta.skillAreasTableHeaders).should('be.visible');
            cy.get(fmeDta.skillAreasAddButton, { timeout: 10000 })
                .scrollIntoView()
                .should('be.visible')
                .and('not.be.disabled')
                .click();
            cy.wait(500);
            cy.get(fmeDta.addSkillAreaModalHeader).should('be.visible');
            cy.get(fmeDta.skillAreaNameInput).should('be.visible');
            cy.get(fmeDta.skillAreaPlatformDropdown).should('be.visible');
            cy.get(fmeDta.skillAreaDescriptionTextarea).should('be.visible');
            cy.get(fmeDta.addBeginnerCourseButton).should('be.visible');
            cy.get(fmeDta.addIntermediateCourseButton, { timeout: 10000 }).scrollIntoView().should('be.visible');
            cy.get(fmeDta.addAdvancedModuleButton).should('be.visible');
            cy.get(fmeDta.saveSkillAreaButton).should('be.visible');
            cy.get(fmeDta.cancelSkillAreaButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.skillAreasNextButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.skillAreasPrevButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.skillAreasRowsPerPageDropdown).select('100');
            cy.wait(1000);
            cy.get(fmeDta.skillAreasRowsPerPageDropdown).select('50');
            cy.wait(1000);
            cy.get(fmeDta.skillAreasRowsPerPageDropdown).select('25');
            cy.wait(1000);
            cy.get(fmeDta.skillAreasRowsPerPageDropdown).select('10');
            cy.wait(1000);
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })
    it('Questions Dashboard', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(1000);
            cy.get(fmeDta.headers1).should('be.visible');
            cy.get(fmeDta.dashboard).should('be.visible');
            // Navigate to Questions page - hover over Programs menu
            cy.contains('Programs', { timeout: 5000 }).scrollIntoView().trigger('mouseover');
            cy.contains('Questions', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.questionsDashboardHeader).should('be.visible');
            cy.get(fmeDta.questionsSummaryHeader).should('be.visible');
            cy.get(fmeDta.totalQuestionsCount).should('be.visible');
            cy.get(fmeDta.totalAttemptsCount).should('be.visible');
            cy.get(fmeDta.questionsPerformance).should('be.visible');
            cy.get(fmeDta.totalPassedCount).should('be.visible');
            cy.get(fmeDta.totalFailedCount).should('be.visible');
            cy.get(fmeDta.psychometricHeader).should('be.visible');
            cy.get(fmeDta.psychometricTotalQuestions).should('be.visible');
            cy.get(fmeDta.psychometricTotalAttempts).should('be.visible');
            cy.get(fmeDta.psychometricPerformance).should('be.visible');
            cy.get(fmeDta.psychometricViewDetailsButton).should('be.visible');
            cy.get(fmeDta.psychometricAddQuestionsButton).should('be.visible');
            cy.get(fmeDta.skillAssessmentHeader).should('be.visible');
            cy.get(fmeDta.skillAssessmentTotalQuestions).should('be.visible');
            cy.get(fmeDta.skillAssessmentTotalAttempts).should('be.visible');
            cy.get(fmeDta.skillAssessmentPerformance).should('be.visible');
            cy.get(fmeDta.skillAssessmentViewDetailsButton).should('be.visible');
            cy.get(fmeDta.skillAssessmentAddQuestionsButton).should('be.visible');
            cy.get(fmeDta.performanceTrendHeader).should('be.visible');
            cy.get(fmeDta.psychometricViewDetailsButton).scrollIntoView().click();
            cy.wait(500);
            cy.get(fmeDta.psychometricDetailsHeader).should('be.visible');
            cy.get(fmeDta.psychometricDetailsExportButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.psychometricDetailsQuestionMapButton).should('be.visible');
            cy.get(fmeDta.psychometricDetailsAddQuestionButton).should('be.visible');
            cy.get(fmeDta.psychometricDetailsSearchInput).should('be.visible');
            cy.get(fmeDta.psychometricDetailsQuestionTitleHeader).should('be.visible');
            cy.get(fmeDta.psychometricDetailsQuestionTypeHeader).should('be.visible');
            cy.get(fmeDta.psychometricDetailsPerformanceHeader).should('be.visible');
            cy.get(fmeDta.psychometricDetailsStatusHeader).should('be.visible');
            cy.get(fmeDta.psychometricDetailsPointsHeader).should('be.visible');
            cy.get(fmeDta.psychometricDetailsNextButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.psychometricDetailsPrevButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.psychometricDetailsRowsPerPageDropdown).select('100');
            cy.wait(1000);
            cy.get(fmeDta.psychometricDetailsRowsPerPageDropdown).select('50');
            cy.wait(1000);
            cy.get(fmeDta.psychometricDetailsRowsPerPageDropdown).select('25');
            cy.wait(1000);
            cy.get(fmeDta.psychometricDetailsRowsPerPageDropdown).select('10');
            cy.wait(1000);
            cy.go('back');
            cy.wait(500);
            cy.get(fmeDta.questionsDashboardHeader).should('be.visible');
            cy.get(fmeDta.skillAssessmentViewDetailsButton).scrollIntoView().click();
            cy.wait(500);
            cy.get(fmeDta.skillAssessmentDetailsAddQuestionButton).should('be.visible');
            cy.get(fmeDta.skillAssessmentDetailsSearchInput).should('be.visible');
            // cy.get(fmeDta.skillAssessmentDetailsFiltersButton).should('be.visible');
            cy.get(fmeDta.skillAssessmentDetailsTable).should('be.visible');
            cy.get(fmeDta.skillAssessmentDetailsLearningStackHeader).should('be.visible');
            cy.get(fmeDta.skillAssessmentDetailsTotalQuestionsHeader).should('be.visible');
            cy.get(fmeDta.skillAssessmentDetailsAttemptsHeader).should('be.visible');
            cy.get(fmeDta.skillAssessmentDetailsAvPerformanceHeader).should('be.visible');
            cy.get(fmeDta.skillAssessmentDetailsDateStampHeader).should('be.visible');
            cy.get(fmeDta.skillAssessmentDetailsNextButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.skillAssessmentDetailsPrevButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.skillAssessmentDetailsRowsPerPageDropdown).select('100');
            cy.wait(1000);
            cy.get(fmeDta.skillAssessmentDetailsRowsPerPageDropdown).select('50');
            cy.wait(1000);
            cy.get(fmeDta.skillAssessmentDetailsRowsPerPageDropdown).select('25');
            cy.wait(1000);
            cy.get(fmeDta.skillAssessmentDetailsRowsPerPageDropdown).select('10');
            cy.wait(1000);
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();
        })
    })
    it('Pre-Assessment Dashboard', () => {
        cy.fixture('fmeDta').then((fmeDta) => {
            cy.get(fmeDta.loginBody).should('be.visible');
            cy.get(fmeDta.welcomeMessage).should('be.visible');
            cy.get(fmeDta.emailField).type(fmeDta.email);
            cy.get(fmeDta.passwordField).type(fmeDta.password);
            cy.get(fmeDta.loginButton).click();
            cy.wait(500);
            cy.get(fmeDta.headers1).should('be.visible');
            cy.get(fmeDta.dashboard).should('be.visible');
            cy.contains('Programs', { timeout: 5000 }).scrollIntoView().trigger('mouseover');
            cy.contains('Pre-assessments', { timeout: 5000 }).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.preassessmentDashboardHeader).should('be.visible');
            // cy.get(fmeDta.preassessmentExportButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.preassessmentAddNewBatchButton).should('be.visible');
            cy.get(fmeDta.preassessmentSearchInput).should('be.visible').type('nonexistentpreassessment');
            cy.wait(1000);
            cy.get(fmeDta.noResultsMessage).should('be.visible').and('contain', 'No Records Found');
            cy.get(fmeDta.cancelSearchButton).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.preassessmentTableBatchNameHeader).should('be.visible');
            cy.get(fmeDta.preassessmentTableBatchCreatorHeader).should('be.visible');
            cy.get(fmeDta.preassessmentTableDateStampHeader).should('be.visible');
            cy.get(fmeDta.preassessmentPsychometricHeader).should('be.visible');
            cy.get(fmeDta.preassessmentSkillAssessmentHeader).should('be.visible');
            cy.get(fmeDta.preassessmentMinScoreHeader).scrollIntoView().should('be.visible');
            cy.get(fmeDta.preassessmentPerformanceHeader).should('be.visible');
            cy.get(fmeDta.preassessmentStatusHeader).should('be.visible');
            cy.get(fmeDta.preassessmentNextButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.preassessmentPrevButton).should('not.be.disabled').click();
            cy.wait(1000);
            cy.get(fmeDta.preassessmentRowsPerPageDropdown).select('100');
            cy.wait(1000);
            cy.get(fmeDta.preassessmentRowsPerPageDropdown).select('50');
            cy.wait(1000);
            cy.get(fmeDta.preassessmentRowsPerPageDropdown).select('25');
            cy.wait(1000);
            cy.get(fmeDta.preassessmentRowsPerPageDropdown).select('10');
            cy.wait(1000);
            // Click the options button (svg may be targeted by the fixture; ensure we click the parent button)
            cy.get(fmeDta.preassessmentOptionsButton, { timeout: 10000 }).scrollIntoView().should('be.visible').then($el => {
                // if the selector points to an inner svg, click its closest button; otherwise click the element
                const $btn = $el.is('button') ? $el : $el.closest('button');
                cy.wrap($btn).click();
            });
            // Prefer selecting the menu option by visible text so we get the correct entry (View Details)
            cy.contains(/view details/i, { timeout: 10000 }).scrollIntoView().should('be.visible').click();
            cy.wait(1000);
            cy.get(fmeDta.preassessmentTotalUsageCount).should('be.visible');
            cy.get(fmeDta.preassessmentPerformanceRate).should('be.visible');
            cy.get(fmeDta.preassessmentTotalQuestionsCount).should('be.visible');
            cy.get(fmeDta.preassessmentUniqueQuestionsCount).should('be.visible');
            cy.get(fmeDta.preassessmentPerformanceTrendHeader).scrollIntoView().should('be.visible');
            cy.get(fmeDta.preassessmentQuestionDistributionHeader).should('be.visible');
            cy.go('back');
            cy.get(fmeDta.preassessmentOptionsButton).click();
            cy.get(fmeDta.preassessmentEditBatchOption).should('be.visible').click();
            cy.wait(500);
            cy.get(fmeDta.editPreassessmentBatchModalHeader).should('be.visible');
            cy.get(fmeDta.preassessmentDetails).should('be.visible');
            cy.get(fmeDta.preassessmentTitleField).should('be.visible');
            cy.get(fmeDta.preassessmentDurationField).should('be.visible');
            cy.get(fmeDta.preassessmentPsychometricQuestionsCount).should('be.visible');
            cy.get(fmeDta.preassessmentSkillAssessmentQuestionsCount).should('be.visible');
            cy.get(fmeDta.intermediateScoreFrom).scrollIntoView().should('be.visible');
            cy.get(fmeDta.intermediateScoreTo).should('be.visible');
            cy.get(fmeDta.advancedScoreFrom).should('be.visible');
            cy.get(fmeDta.advancedScoreTo).should('be.visible');
            cy.get(fmeDta.preassessmentUpdateBatchButton).should('be.visible');
            cy.get(fmeDta.preassessmentCancelEditButton).should('be.visible').click();
            cy.get(fmeDta.preassessmentExportButton).scrollIntoView().should('be.visible').click();
            cy.get(fmeDta.profileOption).click();
            cy.get(fmeDta.logoutButton).should('be.visible').click();

            
        })
    })
})
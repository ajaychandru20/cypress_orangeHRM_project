class JobTitle {

  navigateToAdminPage() {
    cy.contains('.oxd-sidepanel li', 'Admin').click();
  }

  selectJobTitles() {
    cy.contains('[aria-label="Topbar Menu"] li', 'Job').click();
    cy.contains('[role="menu"] li', 'Job Titles').click();
  }

  addJobTitles() {
    cy.fixture("job_title").then((jobTitles) => {

      jobTitles.forEach((data, index) => {

        // Click Add for every job title
        cy.contains("button", "Add").click();

        cy.get('form input.oxd-input').first()
          .clear()
          .type(data.jobTitle);

        cy.get('form textarea[placeholder="Type description here"]')
          .clear()
          .type(data.description);

        cy.get('form textarea[placeholder="Add note"]')
          .clear()
          .type(data.notes);

        // ✅ Register intercept BEFORE save
        cy.intercept(
          "GET",
          "**/api/v2/core/validation/unique**"
        ).as("uniqueValidator");

        cy.contains("button", "Save").click();

        cy.wait("@uniqueValidator")
          .its("response.statusCode")
          .should("eq", 200);

        // Ensure navigation back to list
        cy.url().should("include", "viewJobTitleList");
      });

    });
  }
}

export default new JobTitle();

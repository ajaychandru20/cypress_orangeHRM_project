class LoginPage {
  usernameInput() {
    return cy.get("input[name='username']");
  }

  passwordInput() {
    return cy.get("input[name='password']");
  }

  loginButton() {
    return cy.get("button[type='submit']");
  }
  validateDashboard() {
    cy.intercept("GET", "**/api/v2/dashboard/employees/action-summary").as(
      "dashboard"
    );

    cy.wait("@dashboard").its("response.statusCode").should("eq", 200);
  }

  login(username, password) {
    this.usernameInput().type(username);
    this.passwordInput().type(password);
    this.loginButton().click();
  }
}

export default new LoginPage();

import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../../pages/LoginPage";

Given("Login into OrangeHRM portal", () => {
  cy.visit("/web/index.php/auth/login")
  cy.fixture("users").then((user) => {
    LoginPage.login(user.admin.username, user.admin.password);
  });
});

Given("user navigates to login page", () => {
  cy.visit("/web/index.php/auth/login");
});

When("user enters valid username and password", () => {
  cy.fixture("users").then((user) => {
    LoginPage.login(user.admin.username, user.admin.password);
  });
});

When("user clicks on login button", () => {
  // handled inside login()
});

Then("user should see dashboard page", () => {
  LoginPage.validateDashboard();
  cy.url().should("include", "/dashboard");
});

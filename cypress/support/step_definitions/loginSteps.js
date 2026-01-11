import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import HrLoginPage from "../../PageObject/HrloginPage.js";
Given("I navigate to the {string} login page", (role) => {
  // Visit the login page based on the role
  HrLoginPage.visit(role);
});

When("I login with {string} credentials", (role) => {
  // Dynamically fetch credentials based on role (HR, MANAGER, etc.)
  const email = Cypress.env(`${role}_EMAIL`);
  const password = Cypress.env(`${role}_PASSWORD`);

  if (!email || !password) {
    throw new Error(`Credentials for ${role} not found in .env file`);
  }

  HrLoginPage.login(email, password);
});

Then("I should be redirected to the dashboard", () => {
  // Wait for the redirect and ensure the URL includes '/dashboard'
  cy.url().should('include', '/dashboard', { timeout: 10000 });
});

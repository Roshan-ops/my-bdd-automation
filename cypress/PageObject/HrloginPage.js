class HrLoginPage {
  elements = {
    emailInput: () => cy.get('#login-email'),
    passwordInput: () => cy.get('#login-password'),
    submitBtn: () => cy.get('#login-submit'),
  }

  visit(role) {
    // Dynamically handle the login page for different roles
    const routes = {
      HR: '/#/login',
  // Hypothetical employee login route
    };

    // Default to HR login if role is not recognized
    const route = routes[role] || routes.HR;
    cy.visit(route);
  }

  login(email, password) {
    this.elements.emailInput().type(email);
    this.elements.passwordInput().type(password);
    this.elements.submitBtn().click();
  }
}

export default new HrLoginPage();


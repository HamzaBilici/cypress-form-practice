describe("LoginValidations", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/login");
  });
  it("Only email input is wrong", () => {
    cy.get('[data-cy="email-input"]').type("erdem.guntaywit.comtr");
    cy.get('[data-cy="password-input"]').type("..abcA09!");
    cy.get('[data-cy="terms-checkbox"]').check();
    cy.get('[data-cy="login-button"]').should("be.disabled");
    cy.get('[data-cy="error"]')
      .filter(":visible")
      .should("have.length", 1)
      .and(
        "contain.text",
        "***@***.*** Please use this format for your mail address within the length of 7-15 characters"
      );
  });
  it("Email and password inputs are wrong", () => {
    cy.get('[data-cy="email-input"]').type("erdem.guntaywit.comtr");
    cy.get('[data-cy="password-input"]').type("abc");
    cy.get('[data-cy="terms-checkbox"]').check();
    cy.get('[data-cy="login-button"]').should("be.disabled");
    cy.get('[data-cy="error"]').filter(":visible").should("have.length", 2);
    cy.get('[data-cy="error"]').filter(":visible").contains("***@***.*** Please use this format for your mail address within the length of 7-15 characters");
    cy.get('[data-cy="error"]').filter(":visible").contains("Your password have to contains atleast 1 special character,1 number ,1 upper and 1 lower case");
  });

  it("Email and password correct but terms not checked", () => {
    cy.get('[data-cy="email-input"]').type("erdem.guntay@wit.comtr");
    cy.get('[data-cy="password-input"]').type("..abcA09!");
    cy.get('[data-cy="login-button"]').should("be.disabled");
    cy.get('[data-cy="error"]')
      .filter(":visible")
      .should("have.length", 1)
      .and("contain.text", "You have to accept terms");
  });
});

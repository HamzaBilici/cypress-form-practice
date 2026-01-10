describe('Login Success', () => {
  it('Login success on correct inputs', () => {
    cy.visit('http://localhost:5173/login')
    cy.get('[data-cy="email-input"]').type('erdem.guntay@wit.comtr')
    cy.get('[data-cy="password-input"]').type('..abcA09!')
    cy.get('[data-cy="terms-checkbox"]').check()
    cy.get('[data-cy="login-button"]').click()
    cy.url().should('include','/login/success')  
  })

})


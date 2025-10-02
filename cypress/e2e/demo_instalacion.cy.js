describe('Practica', () => {
  it('Login Incorrecto', () => {
    cy.visit('https://www.saucedemo.com/v1/')
    cy.viewport(1900,800)
    // cy.wait(3000)
    // cy.viewport(500,500)
    // cy.wait(3000)
    cy.title().should("eq","Swag Labs")
    cy.get("#user-name").type("Juan")
    cy.wait(5000)
    cy.get("#password").type("Juan123454")
    cy.get('#login-button').click()
    cy.wait(5000)

  })
})
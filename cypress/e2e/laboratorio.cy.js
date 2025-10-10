describe('Practica', () => {

    beforeEach(() => {
      cy.setCookie('__AUTH-TOKEN-APP', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUzYTljZDY3LWFhYjAtNGQzNi05MjAxLTRkMWM4MmZmNTVjMSIsImlhdCI6MTc2MDA1OTQwNSwiZXhwIjoxNzYyNjUxNDA1fQ.lfHUZf5qbJcaEkbxgm8TJdgMbSm2lGG3oVUI9LvWx1w',
        {secure:true}
      )
    cy.visit('https://www.laboratoriodetesting.com/form-practice')
    })
    /*
    it('Navegar', () => {
    cy.get('.inline-block').click()
    cy.contains('Añadir al carrito').click()
    cy.get('[data-at=cart-opener-mobile]').click()
    cy.get('.py-5.overflow-auto').should('contains.text', 'Bandas Elásticas de Resistencia')
    cy.get('.text-black.text-center').should('have.text', 'Total: $350.00')
    cy.get('[data-at=empty-cart]').click()
    cy.get('.text-black.text-center').should('have.text', 'Total: $0.00')
    */
    it.only('check and uncheck', () => {
      cy.get('[data-at="practice-interests-manual"]').check()
       cy.get('[data-at="practice-interests-devops"]').check()
       cy.get('[data-at="practice-interests-manual"]').should('be.checked')
       cy.get('[data-at="practice-interests-development"]').should('not.be.checked')
    })

  })

describe('checkboxex', () => {
  it('checkbox check, uncheck', () => {
    cy.visit('https://the-internet.herokuapp.com/checkboxes')
    cy.get('input[type="checkbox"]').first().check().should('be.checked')
    cy.get('input[type="checkbox"]').eq(1).uncheck().should('not.be.checked')
  })
})
describe('dropdown', () => {
  it('select dropdown', () => {
    cy.visit('https://the-internet.herokuapp.com/dropdown')
    cy.get('select[id="dropdown"]').select('Option 1')
    cy.get('select[id="dropdown"]').should('have.value', '1')    
  })
})
describe('airarabia newsletter subscription', () => {
  it('subscribe', () => {
    cy.visit('https://www.airarabia.com/en', { timeout: 10000 })
    
    cy.get('button[id="onetrust-accept-btn-handler"]', { timeout: 10000 }).click()
    
    cy.get('input[id="fxb_02838c7d-7476-4fd8-a015-224a030e6825_Fields_e3ebe038-a283-4a8b-b69c-5170dcd00f69__Value"]', { timeout: 10000 }).click().type('anar.guliyev.96@icloud.com')
    
    cy.get('select[id="fxb_02838c7d-7476-4fd8-a015-224a030e6825_Fields_aa3bca7a-09d0-4b32-8ebf-b3a2b2344db5__Value"]').select(5)
    
    cy.get('input[value="Subscribe"]').click()
    
    cy.contains('h3[data-sc-field-key="2FBC147E0CCC4C81B9B0C38E37FDAF6C"]', 'Thank You For Subscribing!').should('be.visible')
  })
})
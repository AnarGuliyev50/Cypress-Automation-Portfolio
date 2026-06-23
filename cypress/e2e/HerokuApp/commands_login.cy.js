describe('cy.login', () => {
  it('cy.login testi', () => {
    cy.fixture('users').then(users => {
      cy.login(users.validUsers.username, users.validUsers.password)
    })
  })
})
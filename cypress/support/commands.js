Cypress.Commands.add('login', (username, password) => { 
  cy.visit('https://the-internet.herokuapp.com/login') 
  cy.get('input[id="username"]').type(username) 
  cy.get('input[id="password"]').type(password) 
  cy.get('button[type="submit"]').click()
})
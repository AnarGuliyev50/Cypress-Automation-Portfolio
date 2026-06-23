describe('Air Arabia - Test', () => {
  
  beforeEach(() => {
    cy.visit('https://www.airarabia.com/')
  })
  it('gedis donuslu bilet rezervasiyasi', () => {
    cy.wait(5000)
    cy.contains('button[id="onetrust-accept-btn-handler"]', 'Tüm Tanımlama Bilgilerini Kabul Et').should('be.visible').click()
    cy.wait(500)
    cy.get('div[class="language-selector-select-item"]').click()
    cy.wait(500)
    cy.contains('English').click()
    cy.wait(5000)
    cy.contains('label[for="journey_type_rt"]', 'Return').click()
    cy.get('input[name="flying-from"]').should('be.visible').and('not.be.disabled').click()
    cy.get('input[name="flying-from"]')
    .type('Baku');
    cy.get('div[class="ff-airport-abr-outer"]').contains('GYD').click()
    cy.wait(500)
    cy.get('input[name="flying-to"]').click().type('Milan')
    cy.get('div[class="ff-airport-abr-outer"]').contains('BGY').click()
    cy.wait(1000)
    cy.get('a[class="btn-next"]').filter(':visible').click()
    cy.wait(500)
    cy.contains('.vc-title', 'August 2026').should('be.visible')
    cy.contains('.vc-title', 'August 2026').parents('.vc-pane').find('.vc-day-content').contains('15').click({ force: true })
    cy.wait(1000)
    cy.get('span.vc-day-content:visible').contains('23').click()
    cy.get('button[class="button-submit"]').click()
    cy.wait(5000)
    cy.get('button[role="button"]').eq(1).click()
    cy.contains('button[class="button-select"]', 'Select').click()
    cy.get('button[role="button"]').eq(1).click()
    cy.contains('button[class="button-select"]', 'Select').click()
    cy.contains('div[class="price-summary__submit"]', 'Enter Passenger Details').click()
    cy.wait(5000)
    cy.contains('div[class="form-input"]', 'Title').click()
    cy.contains('Mr.').should('be.visible').click()
    cy.get('input[name="firstNameAD1"]').click().type('Anar')
    cy.get('input[name="lastNameAD1"]').click().type('Guliyev')
    cy.get('input[name="nationalityAD1Text"]').click().type('Azerbaijan')
    cy.wait(500)
    cy.contains('Azerbaijan').click({ force: true })
    cy.get('input[name="DDText"]').click({ force: true }).type('23')
    cy.get('input[name="MMText"]').click({ force: true }).type('08')
    cy.get('input[name="YYYYText"]').click({ force: true }).type('1997')
    cy.get('input[name="passportNo"]').click().type('12345678')
    cy.get('input[name="expiryDateDDText"]').click({ force: true }).type('21')
    cy.get('input[name="expiryDateMMText"]').click({ force: true }).type('05')
    cy.get('input[name="expiryDateYYYYText"]').click({ force: true }).type('2031')
    cy.get('input[name="contractPersonText"]').click({ force: true })
    cy.get('ul[class="list-item"]').contains('Mr. Anar Guliyev').should('be.visible').click();
    cy.get('input[name="countryText"]').click({ force: true }).type('Azerbaijan')
    cy.get('ul[class="list-item"]').contains('Azerbaijan').should('be.visible').click();
    cy.get('input[name="email"]').type('anar.guliyev.96@icloud.com')
    cy.get('input[name="mobileDuringTravel"]').type('559811817')
    cy.contains('button[type="submit"]', 'Add baggage & extras').click();
    cy.get('button[class="generic-extras-item__skip"]').contains('Skip Selection').should('be.visible').click()
    cy.wait(500)
    cy.get('button[class="generic-extras-item__skip"]').contains('Skip selection').should('be.visible').click();
    cy.contains('.extras-card-item', 'Baggage').find('button.extras-card-item__btn').click();
    cy.contains('p[class="baggage-item__type"]', 'No Bag').click();
    cy.contains('button[class="extras-segments-controller__next"]', 'Next Flight').click()
    cy.contains('p[class="baggage-item__price"]', 'AZN 21').click();
    cy.contains('button[class="extras-segments-controller__next"]', 'Confirm').click();
    cy.contains('button[class="btn-submit btn-payment"]', 'Proceed to payment').should('be.visible').click({ force: true });
    cy.get('input[name="cardHolderName"]').should('be.visible').type('Thanks for reviewing')
  });
});





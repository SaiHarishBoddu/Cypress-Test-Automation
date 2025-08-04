describe('Flight booking test', () => {


  it('Booking the cheapest flight from Boston to Rome', () => {
    cy.visit('/'); // Ensure the base URL is set in cypress.config.js
    cy.get('select[name="fromPort"]', { timeout: 10000 }).select('Boston').should('have.value', 'Boston');
    cy.get('select[name="toPort"]', { timeout: 10000 }).select('Rome').should('have.value', 'Rome');
    cy.get('input[type="submit"]').click();
    cy.get('h3', { timeout: 10000 }).should('contain.text', 'Flights from Boston to Rome:')

    // Find the cheapest flight by iterating through the rows of the table
    cy.get('table tbody tr').then($rows => {
      let cheapestIndex = -1;
      let cheapestPrice = Number.POSITIVE_INFINITY;

      $rows.each((index, row) => {
        const priceText = Cypress.$(row).find('td').eq(5).text();
        const price = parseFloat(priceText.replace('$', '').trim());
        if (price < cheapestPrice) {
          cheapestPrice = price;
          cheapestIndex = index;
        }
      });

      // Click the "Choose This Flight" button for the cheapest flight
      cy.wrap($rows)
        .eq(cheapestIndex)
        .find('input[type="submit"]')
        .click();
    });
    cy.fixture('bookingdetails.json').then((details) => {
      cy.get('h2', { timeout: 10000 }).should('contain.text', 'Your flight from TLV to SFO has been reserved.');
      cy.get('#inputName').type(details.name);
      cy.get('#address').type(details.address);
      cy.get('#city').type(details.city);
      cy.get('#state').type(details.state);
      cy.get('#zipCode').type(details.zipCode);
      cy.get('#cardType').select(details.cardType);
      cy.get('#creditCardNumber').type(details.creditCardNumber);
      cy.get('#creditCardMonth').clear().type(details.creditCardMonth);
      cy.get('#creditCardYear').clear().type(details.creditCardYear);
      cy.get('#nameOnCard').type(details.nameOnCard);
      cy.get('input[type="submit"]').click();
      cy.get('h1', { timeout: 10000 }).should('contain.text', 'Thank you for your purchase today!');
    });


  });


});






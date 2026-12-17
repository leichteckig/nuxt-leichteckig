describe('Check "Contact" area', () => {
  it('navigates from the footer → contact page', () => {
    cy.visit('/');
    cy.waitForHydration();

    cy.get('[data-cy=Footer] [data-cy=SocialContact]').click();

    cy.location('pathname').should('eq', '/contact/');
    cy.get('[data-cy=ContactForm]').should('be.visible');
  });

  it('renders the form server-side → it works without JavaScript', () => {
    cy.request('/contact/').its('body').then((html) => {
      expect(html).to.contain('name="contact"');
      expect(html).to.contain('data-netlify="true"');
      expect(html).to.contain('name="form-name"');
      expect(html).to.contain('name="bot-field"');
    });
  });

  it('submits an invalid email → shows the error only after interaction', () => {
    cy.visit('/contact/');
    cy.waitForHydration();

    cy.get('#contact-email-error').should('not.be.visible');
    cy.get('[data-cy=ContactEmail]').should('have.attr', 'aria-invalid', 'false');

    // :user-invalid ignores Cypress' synthetic typing/blur, but a submit
    // attempt counts as interaction for every field
    cy.get('[data-cy=ContactEmail]').type('not-an-email');
    cy.get('[data-cy=ContactSubmit]').click();

    cy.get('#contact-email-error').should('be.visible');
    cy.get('[data-cy=ContactEmail]')
      .should('have.attr', 'aria-invalid', 'true')
      .and('have.attr', 'aria-describedby', 'contact-email-error');

    cy.get('[data-cy=ContactEmail]').clear().type('ada@example.com');

    cy.get('#contact-email-error').should('not.be.visible');
    cy.get('[data-cy=ContactEmail]')
      .should('have.attr', 'aria-invalid', 'false')
      .and('not.have.attr', 'aria-describedby');
  });

  it('submits the form → lands on the thank-you page', () => {
    // Netlify accepts the POST in production; here it is stubbed
    cy.intercept('POST', '/', { statusCode: 200 }).as('submit');

    cy.visit('/contact/');
    cy.waitForHydration();

    cy.get('[data-cy=ContactName]').type('Ada');
    cy.get('[data-cy=ContactEmail]').type('ada@example.com');
    cy.get('[data-cy=ContactMessage]').type('Hello, this is a test message.');
    cy.get('[data-cy=ContactSubmit]').click();

    cy.wait('@submit').its('request.body').should('contain', 'form-name=contact');
    cy.location('pathname').should('eq', '/contact/thanks/');
    cy.get('[data-cy=ContactThanks]').should('be.visible');
  });

  it('fails to send → shows an error and stays on the page', () => {
    cy.intercept('POST', '/', { statusCode: 500 }).as('submit');

    cy.visit('/contact/');
    cy.waitForHydration();

    cy.get('[data-cy=ContactName]').type('Ada');
    cy.get('[data-cy=ContactEmail]').type('ada@example.com');
    cy.get('[data-cy=ContactMessage]').type('Hello, this is a test message.');
    cy.get('[data-cy=ContactSubmit]').click();

    cy.wait('@submit');
    cy.get('[data-cy=ContactError]').should('be.visible');
    cy.location('pathname').should('eq', '/contact/');
  });
});

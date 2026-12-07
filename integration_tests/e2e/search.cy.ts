import checkAccessibility from '../support/accessibility'

context('Search', () => {
  it('meets WCAG 2.2 AA accessibility standards', () => {
    cy.visit('/search')
    cy.get('h1').should('contain.text', 'Find a person on probation')
    checkAccessibility()
  })

  it('meets WCAG 2.2 AA accessibility standards with results', () => {
    cy.visit('/search')
    cy.get('#search').type('test')
    cy.get('button').click()
    cy.get('#search-results-container').should('contain.text', 'of 2 results.')
    checkAccessibility()
  })

  it('displays results', () => {
    cy.visit('/search')
    cy.get('#search').type('test')
    cy.get('button').click()
    cy.get('#search-results-container')
      .should('contain.text', 'Showing 1 to 2')
      .should('contain.text', 'of 2 results.')
      .should('contain.text', 'John')
      .should('contain.text', 'Jane')
  })
})

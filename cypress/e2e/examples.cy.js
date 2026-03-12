describe('Various examples', () => {
    beforeEach(() => {
        cy.visit('/examples')
    })
    it('multi-page testing', () => {
        cy.getDataText('nav-why-cypress').click()
        cy.location("pathname").should("equal", "/")
        
        cy.getDataText('nav-overview').click()
        cy.location("pathname").should("equal", "/overview")
        
        cy.getDataText('nav-fundamentals').click()
        cy.location("pathname").should("equal", "/fundamentals")

        cy.getDataText('nav-forms').click()
        cy.location("pathname").should("equal", "/forms")

        cy.getDataText('nav-examples').click()
        cy.location("pathname").should("equal", "/examples")
    })
    it('intercepts', () => {
        cy.intercept("POST", 'http://localhost:3000/examples', {
            fixture: 'mock.json'
            // body: {
            //     message: 'successfully intercepted request'
            // }
        })
        cy.getDataText('post-button').click()
    })
    it.only('grudges', () => {
        cy.contains(/add some grudges/i)
        cy.getDataText('grudge-list').within(() => {
            cy.get('li').should('have.length', 0)
        })

        cy.getDataText('clear-button').should('not.exist')
        cy.getDataText('grudge-list-title').should('have.text', 'Add Some Grudges')

        cy.getDataText('grudge-input').within(() => {
            cy.get('input').type('some grudge')
        })
        cy.getDataText('add-grudge-button').click()
        cy.getDataText('grudge-list').within(() => {
            cy.get('li').should('have.length', 1)
        })
        cy.getDataText('grudge-list-title').should('have.text', 'Grudges')

        cy.getDataText('grudge-input').within(() => {
            cy.get('input').type('some grudge 2')
        })
        cy.getDataText('add-grudge-button').click()
        cy.getDataText('grudge-list').within(() => {
            cy.get('li').should('have.length', 2)
            cy.get('li').its(0).should('contains.text', 'some grudge')
        })

        cy.getDataText('grudge-list').within(() => {
            cy.get('li').its(0).within(() => {
                cy.get('Button').click()
            })
            cy.get('li').should('have.length', 1)
        })
        cy.getDataText('clear-button').click()
        cy.getDataText('grudge-list').within(() => {
            cy.get('li').should('have.length', 0)
        })
    })
})
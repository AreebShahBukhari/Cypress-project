describe('Forums test', () => {
    beforeEach(() => {
        cy.visit('/forms')
    })
    it('Tests form', () =>{
        cy.contains(/Testing forms/i)
        cy.getDataText('subscribe-form').find('input').as('sub-input') //giving the input an alias (sub-input)
        cy.get('@sub-input').type('libra.areeb@gmail.com')
        cy.contains(/Successfully subbed: libra.areeb@gmail.com!/i).should("not.exist")
        cy.getDataText('subscribe-button').click()
        cy.contains(/Successfully subbed: libra.areeb@gmail.com!/i).should("exist")
        cy.wait(3000)
        cy.contains(/Successfully subbed: libra.areeb@gmail.com!/i).should("not.exist")

        cy.get('@sub-input').type('libra.areeb@gmail.net')
        cy.contains(/invalid email: libra.areeb@gmail.net!/i).should("not.exist")
        cy.getDataText('subscribe-button').click()
        cy.contains(/invalid email: libra.areeb@gmail.net!/i).should("exist")

        cy.wait(3000)
        cy.getDataText('subscribe-button').click()
        cy.contains(/fail!/i).should("exist")

    })
})
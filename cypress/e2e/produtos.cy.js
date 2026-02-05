describe('Funcionalidade: Listagem de Produtos', () => {

    beforeEach(() => {
        cy.visit(URL)
    });

    it('Deve exibir a listagem de produtos', () => {
        cy.get('.produto-item').should('exist').and('have.length.greaterThan', 0)
    })

    it('Deve pesquisar um produto', () => {
        cy.get('name=search').type('Notebook')
        cy.get('#btn=search').click()
        cy.contains('Notebook').should('be.visible')
    });

    it('Deve navegar para a página do produto', () => {
        cy.get('.produto-item').first().click()
        cy.url().should('include', 'produto')
    })

});
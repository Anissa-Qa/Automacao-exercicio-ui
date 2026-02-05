describe('Funcionalidade: Fluxo de Login em aplicativo'() => {

    beforeEach(() => {
    cy.visit(URL)
});

it('Deve realizar login no aplicativo com sucesso', () => {
    let email = `teste${Date.now()}@teste.com`
    cy.get['name=email'].type('email')
    cy.get['name=password'].type('Anissa123')
    cy.get['btn=submit'].click('enviar')
    //resultado esperado
    cy.contains('Login efetuado com sucesso').should('exist')
});

it('Deve validar mensagem de erro ao enviar sem preencher email', () => {
    cy.get['name=email'].clear()
    cy.get['name=password'].type('Anissa123')
    cy.get['btn=submit'].click()
    //resultado esperado
    cy.get('alert message').should('contain', 'Preencha o campo email')
})

it('Deve validar mensagem de erro ao enviar sem preencher senha', () => {
    cy.get['name=email'].type('anissa@teste.com')
    cy.get['name=password'].clear()
    cy.get['btn=submit'].click()
    //resultado esperado
    cy.get('alert message').should('contain', 'Preencha o campo senha')
})
});
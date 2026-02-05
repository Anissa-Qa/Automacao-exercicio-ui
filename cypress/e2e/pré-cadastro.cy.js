describe('Funcionaludade: Pré-cadastro em aplicativo', () => {

    beforeEach(() => {
        cy.visit(URL)
    });


    it('Deve realizar pré-cadastro com sucesso', () => {
        let nome = faker.person.firstName()
        let email = faker.internet.email()
        let phone = faker.phone.phone()
        cy.get('name=name').type(nome)
        cy.get('name=email').type(email)
        cy.get('name=phone').type(phone)
        cy.get('name="senha').type('Anissa123')
        cy.get('#btn-submit').click()
        cy.contains('Pré-Cadastro realizado com sucesso!').should('exist')
    })

    it('Deve validar mensagem de erro ao enviar sem preencher nome', () => {
        cy.get('name=name').clear()
        cy.get('name=email').type('anissa@teste.com')
        cy.get('name=phone').type('48988567477')
        cy.get('name="senha').type('Anissa123')
        cy.get('#btn=submit').click()
        cy.get('alert-container').should('contain', 'Por favor, preencha o campo Nome')
    })

    it('Deve validar mensagem de erro ao enviar sem preencher email', () => {
        cy.get('name=name').type('Anissa Ahme')
        cy.get('name=email').clear()
        cy.get('name=phone').type('48988567477')
        cy.get('name="senha').type('Anissa123')
        cy.get('#btn=submit').click()
        cy.get('#alert-container').should('contain', 'Por favor, preencha o campo email')
    })

    it('Deve validar mensagem de erro ao enviar sem preencher phone', () => {
        cy.get('name=name').type('Anissa Ahme')
        cy.get('name=email').type('anissa@teste.com')
        cy.get('name=phone').clear()
        cy.get('name="senha').type('Anissa123')
        cy.get('#btn-submit').click()
        cy.get('alert-container').should('contain', 'Por favor, preencha o campo phone')
    })

    it('Deve validar mensagem de erro ao enviar sem preencher senha', () => {
        cy.get('name=name').type('Anissa Ahme')
        cy.get('name=email').type('anissa@teste.com')
        cy.get('name=phone').type('48988567477')
        cy.get('name="senha').clear()
        cy.get('#tn-submit').click()
        cy.get('alert-container').should('contain', 'Por favor, preencha o campo senha')
    })

});
});
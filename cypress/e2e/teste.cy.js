
describe('Pagina incial', () => {
    it('deve exibir o titulo corretamente', () => {
        cy.visit('http://localhost:3000/')
        cy.contains('Teste cypress').should('be.visible')
    })
})
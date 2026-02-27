describe('Login', () => {
  it('deve exibir tela de login e autenticar', () => {
    cy.visit('/login');
    cy.get('input[type=email]').type('admin@empresa.com');
    cy.get('input[type=password]').type('admin123');
    cy.get('button[type=submit]').click();
    cy.contains('Dashboard').should('exist');
  });
});

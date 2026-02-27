// Teste E2E: Login do usuário

describe('Login', () => {
  it('deve fazer login com credenciais válidas', () => {
    cy.visit('/login');
    cy.get('input[name="email"]').type('admin@empresa.com');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.url().should('not.include', '/login');
    cy.contains('Dashboard');
  });

  it('deve exibir erro com credenciais inválidas', () => {
    cy.visit('/login');
    cy.get('input[name="email"]').type('admin@empresa.com');
    cy.get('input[name="password"]').type('senhaerrada');
    cy.get('button[type="submit"]').click();
    cy.contains('Credenciais inválidas').should('be.visible');
  });
});

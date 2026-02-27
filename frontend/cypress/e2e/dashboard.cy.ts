// Teste E2E: Dashboard

describe('Dashboard', () => {
  beforeEach(() => {
    cy.visit('/login');
    cy.get('input[name="email"]').type('admin@empresa.com');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.url().should('not.include', '/login');
  });

  it('deve exibir métricas do dashboard', () => {
    cy.visit('/dashboard');
    cy.contains('Métricas').should('be.visible');
    cy.contains('Total de Clientes');
    cy.contains('Total de Tarefas');
  });
});

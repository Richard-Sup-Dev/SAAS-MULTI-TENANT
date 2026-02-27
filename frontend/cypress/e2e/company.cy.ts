// Teste E2E: Cadastro de empresa

describe('Cadastro de Empresa', () => {
  beforeEach(() => {
    cy.visit('/login');
    cy.get('input[name="email"]').type('admin@empresa.com');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.url().should('not.include', '/login');
  });

  it('deve cadastrar uma nova empresa', () => {
    cy.visit('/empresas');
    cy.get('button').contains('Nova Empresa').click();
    cy.get('input[name="name"]').type('Empresa E2E Teste');
    cy.get('select[name="planId"]').select(1);
    cy.get('button[type="submit"]').click();
    cy.contains('Empresa E2E Teste').should('be.visible');
  });
});

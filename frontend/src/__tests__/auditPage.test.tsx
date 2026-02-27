
import { render, screen } from '@testing-library/react';
import AuditPage from '../app/audit/page';
import { Providers } from '../testUtils/providers';

describe('AuditPage', () => {
  it('renderiza título de auditoria', () => {
    render(
      <Providers>
        <AuditPage />
      </Providers>
    );
    expect(screen.getByText(/Auditoria/i)).toBeInTheDocument();
  });
});

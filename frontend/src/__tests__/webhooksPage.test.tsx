
import { render, screen } from '@testing-library/react';
import WebhooksPage from '../app/webhooks/page';
import { Providers } from '../testUtils/providers';

describe('WebhooksPage', () => {
  it('renderiza título e tabela de webhooks', () => {
    render(
      <Providers>
        <WebhooksPage />
      </Providers>
    );
    expect(screen.getByText(/Webhooks/i)).toBeInTheDocument();
    // Verifica o header da tabela especificamente
    expect(screen.getByRole('columnheader', { name: /URL/i })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: /Evento/i })).toBeInTheDocument();
  });
});

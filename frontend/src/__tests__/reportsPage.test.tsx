
import { render, screen } from '@testing-library/react';
import ReportsPage from '../app/reports/page';
import { Providers } from '../testUtils/providers';

describe('ReportsPage', () => {
  it('renderiza título de relatórios', () => {
    render(
      <Providers>
        <ReportsPage />
      </Providers>
    );
    expect(screen.getByText(/Relatórios/i)).toBeInTheDocument();
  });
});

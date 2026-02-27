
import { render, screen } from '@testing-library/react';
import ExportPage from '../app/export/page';
import { Providers } from '../testUtils/providers';

describe('ExportPage', () => {
  it('renderiza título de exportação', () => {
    render(
      <Providers>
        <ExportPage />
      </Providers>
    );
    expect(screen.getByText(/Exportação/i)).toBeInTheDocument();
  });
});

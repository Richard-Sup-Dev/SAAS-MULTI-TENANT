
import { render, screen } from '@testing-library/react';
import AnalyticsPage from '../app/analytics/page';
import { Providers } from '../testUtils/providers';

describe('AnalyticsPage', () => {
  it('renderiza título de analytics', () => {
    render(
      <Providers>
        <AnalyticsPage />
      </Providers>
    );
    expect(screen.getByText(/Analytics/i)).toBeInTheDocument();
  });
});

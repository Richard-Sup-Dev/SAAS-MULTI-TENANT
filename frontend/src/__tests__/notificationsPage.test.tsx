
import { render, screen } from '@testing-library/react';
import NotificationsPage from '../app/notifications/page';
import { Providers } from '../testUtils/providers';

describe('NotificationsPage', () => {
  it('renderiza título de notificações', () => {
    render(
      <Providers>
        <NotificationsPage />
      </Providers>
    );
    expect(screen.getByText(/Notificações/i)).toBeInTheDocument();
  });
});

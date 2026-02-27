import { render, screen } from '@testing-library/react';
import DashboardPage from '../app/dashboard/page';
jest.mock('../app/utils/jwt', () => ({ isJwtExpired: () => false }));

describe('DashboardPage', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: () => 'demo-token',
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        statusText: 'OK',
        json: () => Promise.resolve({
          totalClients: 10,
          totalTasks: 20,
          openTasks: 5,
          completedTasks: 15
        }),
        text: () => Promise.resolve(''),
        headers: { get: () => null },
        clone: function () { return this; },
      } as unknown as Response)
    );
  });
  afterEach(() => {
    jest.resetAllMocks();
  });
  it('renderiza título do dashboard', async () => {
    render(<DashboardPage />);
    const allDashboardTexts = await screen.findAllByText(/Dashboard/i);
    // Verifica se algum dos elementos é um h1
    expect(allDashboardTexts.some(el => el.tagName === 'H1')).toBe(true);
  });
});

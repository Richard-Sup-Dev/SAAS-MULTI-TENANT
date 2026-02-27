import { render, screen } from '@testing-library/react';
import LoginPage from '../app/login/page';

jest.mock('../app/utils/jwt', () => ({ isJwtExpired: () => false }));

describe('LoginPage', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: () => 'demo-token',
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });
    global.fetch = jest.fn(() => Promise.resolve({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: () => Promise.resolve({}),
      text: () => Promise.resolve(''),
      headers: { get: () => null },
      clone: function () { return this; },
    } as unknown as Response));
  });
  afterEach(() => {
    jest.resetAllMocks();
  });
    it('renderiza título de login', async () => {
      render(<LoginPage />);
      const title = await screen.findByText('LOGIN', {}, { timeout: 9000 });
      expect(title).toBeInTheDocument();
  }, 10000);
});

import { render, screen } from '@testing-library/react';
import PlanosPage from '../app/planos/page';

jest.mock('../app/utils/jwt', () => ({ isJwtExpired: () => false }));

describe('PlanosPage', () => {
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
      json: () => Promise.resolve([]),
      text: () => Promise.resolve(''),
      headers: { get: () => null },
      clone: function () { return this; },
    } as unknown as Response));
  });
  afterEach(() => {
    jest.resetAllMocks();
  });
  it('renderiza título de planos', async () => {
    render(<PlanosPage />);
    expect(await screen.findByText(/Planos/i)).toBeInTheDocument();
  });
});

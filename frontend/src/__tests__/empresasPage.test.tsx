import { render, screen } from '@testing-library/react';
import EmpresasPage from '../app/empresas/page';
jest.mock('../app/utils/jwt', () => ({ isJwtExpired: () => false }));

describe('EmpresasPage', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: () => 'demo-token',
        setItem: jest.fn(),
        removeItem: jest.fn(),
      },
      writable: true,
    });
    global.fetch = jest.fn((url) => {
      const response = {
        ok: true,
        status: 200,
        statusText: 'OK',
        json: () => Promise.resolve([]),
        text: () => Promise.resolve(''),
        headers: { get: () => null },
        clone: function () { return this; },
      } as unknown as Response;
      return Promise.resolve(response);
    });
  });
  afterEach(() => {
    jest.resetAllMocks();
  });
  it('renderiza título de empresas', async () => {
    render(<EmpresasPage />);
    expect(await screen.findByText(/Empresas/i)).toBeInTheDocument();
  });
});

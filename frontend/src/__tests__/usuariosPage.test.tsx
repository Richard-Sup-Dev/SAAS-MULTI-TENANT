import { render, screen } from '@testing-library/react';
import UsuariosPage from '../app/usuarios/page';

jest.mock('../app/utils/jwt', () => ({ isJwtExpired: () => false }));

describe('UsuariosPage', () => {
  beforeEach(() => {
    // Mock localStorage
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
        json: () => Promise.resolve([]),
        text: () => Promise.resolve(''),
        headers: { get: () => null },
        clone: function () { return this; },
      } as unknown as Response)
    );
  });
  afterEach(() => {
    jest.resetAllMocks();
  });
  it('renderiza título de usuários', async () => {
    render(<UsuariosPage />);
    expect(await screen.findByText(/Usuários/i)).toBeInTheDocument();
  });
});

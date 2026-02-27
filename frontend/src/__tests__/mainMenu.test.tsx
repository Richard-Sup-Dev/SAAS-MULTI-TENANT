import { render, screen } from '@testing-library/react';
import MainMenu from '../app/components/MainMenu';

describe('MainMenu', () => {
  it('renderiza o menu principal', () => {
    render(<MainMenu />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});

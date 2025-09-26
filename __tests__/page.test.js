import { render, screen } from '@testing-library/react';
import Home from '../app/page';

describe('Home', () => {
  it('renders the welcome message', () => {
    render(<Home />);
    const heading = screen.getByText('مرحباً بك في تطبيق جمعية نماء الأهلية');
    expect(heading).toBeInTheDocument();
  });
});

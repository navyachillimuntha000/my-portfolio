import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Navya Chillimuntha portfolio details accurately', () => {
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Navya Chillimuntha/i);
  expect(screen.getByText('2023 – 2025')).toBeInTheDocument();
  expect(screen.getByText('2023')).toBeInTheDocument();
  expect(screen.queryByText('Not specified')).not.toBeInTheDocument();

  expect(screen.getByText('Computer Fundamentals')).toBeInTheDocument();
  expect(screen.queryByText('01')).not.toBeInTheDocument();

  const email = 'navyachillimuntha000@gmail.com';
  expect(screen.getByText(email)).toBeInTheDocument();

  const heroMailLink = screen.getByRole('link', { name: /Email Me/i });
  expect(heroMailLink).toHaveAttribute('href', `mailto:${email}`);

  const contactMailLink = screen.getByRole('link', { name: new RegExp(`Send email to ${email}`, 'i') });
  expect(contactMailLink).toHaveAttribute('href', `mailto:${email}`);

  const linkedinText = 'linkedin.com/in/navya-chillimuntha-b23719449';
  expect(screen.getByText(linkedinText)).toBeInTheDocument();
  expect(screen.getByText(linkedinText).closest('a')).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/navya-chillimuntha-b23719449/'
  );
  expect(screen.queryByText(/459298440/)).not.toBeInTheDocument();
});

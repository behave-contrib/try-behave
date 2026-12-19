import { render, screen } from '@testing-library/react';
import App from './App';
import config from './config/config.json';

class FakeWorker {
  postMessage() {}
  terminate() {}
}

beforeEach(() => {
  global.Worker = FakeWorker;
  global.fetch = jest.fn(() => Promise.resolve({ text: () => Promise.resolve('') }));
});

test('renders the feature runner', async () => {
  render(<App />);
  expect(screen.getByText(/how does it work\?/i)).toBeInTheDocument();
  expect(await screen.findByRole('option', { name: config.fileOptions[0] })).toBeInTheDocument();
});

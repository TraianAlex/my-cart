import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { it } from 'vitest';
import App from './App';

it('renders without crashing', async () => {
  const div = document.createElement('div');
  const root = createRoot(div);

  await act(async () => {
    root.render(
      <BrowserRouter>
        <App />
      </BrowserRouter>,
    );
  });

  await act(async () => {
    root.unmount();
  });
});

import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import Rails from '@rails/ujs';
import * as ActiveStorage from '@rails/activestorage';
import '../channels';
import App from '../components/App';
import store from '../store/store';

Rails.start();
ActiveStorage.start();

document.addEventListener('DOMContentLoaded', () => {
  const container = document.body.appendChild(document.createElement('div'));
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
    </React.StrictMode>
  );
});

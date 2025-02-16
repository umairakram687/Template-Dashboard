/* eslint-disable react/display-name */
/* eslint-disable react/react-in-jsx-scope */
import ReactDOM from 'react-dom/client';
import { Suspense, StrictMode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Provider } from 'react-redux';
import { persistor, store } from './redux/store';
import { PersistGate } from 'redux-persist/lib/integration/react';
import { ReactQueryProvider } from './api/provider';
import { ToastContainer } from 'react-toastify';
import App from './App';


// ----------------------------------------------------------------------

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <Suspense>
          <ReactQueryProvider>
            <Provider store={store}>
              <PersistGate persistor={persistor}>
                <ToastContainer />
                <App />
              </PersistGate>
            </Provider>
          </ReactQueryProvider>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

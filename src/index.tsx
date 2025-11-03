import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { ThemeProvider } from './contexts/ThemeContext';
import { OrderProvider } from './contexts/OrderContext';
import './styles/globals.css';

ReactDOM.render(
  <React.StrictMode>
    <ThemeProvider>
      <OrderProvider>
        <App />
      </OrderProvider>
    </ThemeProvider>
  </React.StrictMode>,
  document.getElementById('root')
);
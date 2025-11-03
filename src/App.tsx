import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { OrderProvider } from './contexts/OrderContext';
import Home from './pages/Home';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <OrderProvider>
        <Home />
      </OrderProvider>
    </ThemeProvider>
  );
};

export default App;
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { OrderProvider } from './contexts/OrderContext';
import Home from './pages/Home';
import './styles/globals.css';
import './styles/theme.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <OrderProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* add more routes here as needed, e.g. /menu, /cart */}
          </Routes>
        </BrowserRouter>
      </OrderProvider>
    </ThemeProvider>
  );
};

export default App;
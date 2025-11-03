import React, { useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';

const ThemeToggle: React.FC = () => {
    const { toggleTheme, isDarkMode } = useContext(ThemeContext);

    return (
        <button onClick={toggleTheme} className="theme-toggle">
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
    );
};

export default ThemeToggle;
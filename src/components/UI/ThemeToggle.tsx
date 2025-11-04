import { useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';

const ThemeToggle = (): JSX.Element | null => {
    const ctx = useContext(ThemeContext);

    // guard in case the context is not provided
    if (!ctx) return null;

    const { toggleTheme, isDarkMode } = ctx;

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="theme-toggle"
            aria-pressed={!!isDarkMode}
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        >
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
    );
};

export default ThemeToggle;
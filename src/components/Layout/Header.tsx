import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../UI/ThemeToggle';

const Header: React.FC = () => {
    return (
        <header className="header">
            <h1>Menu Order App</h1>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/menu">Menu</Link>
                    </li>
                    <li>
                        <Link to="/cart">Cart</Link>
                    </li>
                </ul>
            </nav>
            <ThemeToggle />
        </header>
    );
};

export default Header;
import React from 'react';
import { NavLink } from 'react-router-dom';
import ThemeToggle from '../UI/ThemeToggle';

const Header: React.FC = () => {
    return (
        <header className="header" role="banner">
            <h1>Menu Order App</h1>
            <nav aria-label="Main navigation">
                <ul>
                    <li>
                        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/menu" className={({ isActive }) => (isActive ? 'active' : '')}>
                            Menu
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active' : '')}>
                            Cart
                        </NavLink>
                    </li>
                </ul>
            </nav>
            <ThemeToggle />
        </header>
    );
};

export default Header;
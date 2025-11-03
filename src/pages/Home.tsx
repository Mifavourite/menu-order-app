import React from 'react';
import MenuList from '../components/Menu/MenuList';
import Cart from '../components/Order/Cart';
import ThemeToggle from '../components/UI/ThemeToggle';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const Home: React.FC = () => {
    return (
        <div>
            <Header />
            <ThemeToggle />
            <MenuList />
            <Cart />
            <Footer />
        </div>
    );
};

export default Home;
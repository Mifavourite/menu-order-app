import React from 'react';
import MenuList from '../components/Menu/MenuList';
import Cart from '../components/Order/Cart';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

const Home = (): JSX.Element => {
    return (
        <>
            <Header />
            <main aria-label="Main content">
                <MenuList />
                <Cart />
            </main>
            <Footer />
        </>
    );
};

export default Home;
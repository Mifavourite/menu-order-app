import React from 'react';

const Footer = (): JSX.Element => {
    return (
        <footer style={{ textAlign: 'center', padding: '1rem', background: '#333', color: '#fff' }}>
            <p>&copy; {new Date().getFullYear()} Menu Order App. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
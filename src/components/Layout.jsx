import React from 'react';
import Header from './Header';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 pb-8">
                {children}
            </main>
            <footer className="glass mt-auto py-6 text-center text-gray-700">
                <p>© {new Date().getFullYear()} Wedding Invitation Templates. Created with love.</p>
            </footer>
        </div>
    );
};

export default Layout;

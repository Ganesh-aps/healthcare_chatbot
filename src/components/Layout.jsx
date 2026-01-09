import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children }) => {
    return (
        <div className="flex h-screen bg-white overflow-hidden font-sans text-slate-900">
            <Sidebar />
            <div className="flex-1 flex flex-col h-full relative">
                <Header />
                <main className="flex-1 overflow-hidden relative flex flex-col">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;

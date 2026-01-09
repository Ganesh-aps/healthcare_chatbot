import React from 'react';

const Header = () => {
    return (
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm z-10">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                    AI
                </div>
                <div>
                    <h1 className="text-sm font-semibold text-slate-800">Dr. AI Assistant</h1>
                    <p className="text-xs text-emerald-600 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        Online
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="text-slate-400 hover:text-slate-600 transition-colors">
                    <span className="sr-only">Help</span>
                    ?
                </button>
            </div>
        </header>
    );
};

export default Header;

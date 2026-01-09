import React from 'react';

const Sidebar = () => {
    return (
        <aside className="hidden md:flex flex-col w-64 bg-slate-50 border-r border-slate-200 h-full">
            <div className="p-4 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                    <span className="text-emerald-600">✚</span> HealthBot
                </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">History</div>
                <ul className="space-y-2">
                    <li>
                        <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-white hover:shadow-sm transition-all">
                            Symptom Check: Fever
                        </button>
                    </li>
                    <li>
                        <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-white hover:shadow-sm transition-all">
                            Dietary Advice
                        </button>
                    </li>
                </ul>
            </div>
            <div className="p-4 border-t border-slate-200">
                <button className="flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600 transition-colors">
                    <span>⚙️</span> Settings
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;

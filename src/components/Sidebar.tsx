import React from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, MessageSquare, LogOut, Globe, User } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
    onNewChat: () => void;
    handleLogout: () => void;
    toggleLanguage: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar, onNewChat, handleLogout, toggleLanguage }) => {
    const { t, i18n } = useTranslation();
    // const isRtl = i18n.dir() === 'rtl'; // Unused for now

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={clsx(
                    "fixed inset-0 bg-black/60 z-40 lg:hidden transition-opacity backdrop-blur-sm",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={toggleSidebar}
            />

            {/* Sidebar Container - Floating Glass Panel style for Desktop */}
            <div className={clsx(
                "fixed lg:static inset-y-0 left-0 z-50 w-72 lg:w-64 flex flex-col transition-all duration-300 transform lg:translate-x-0 lg:m-4 lg:rounded-2xl glass-panel",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>

                {/* Header / New Chat */}
                <div className="p-4 px-5 pt-6">
                    <h1 className="text-xl font-bold tracking-tight text-white mb-6 flex items-center gap-2">
                        <span className="w-2 h-6 bg-gradient-to-b from-amber-300 to-amber-600 rounded-full inline-block"></span>
                        <span>Legal AI</span>
                    </h1>

                    <button
                        onClick={onNewChat}
                        className="w-full group flex items-center justify-between px-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-white shadow-lg shadow-amber-900/20 transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                        <span className="text-sm font-semibold tracking-wide">{t('new_chat', 'New Consultation')}</span>
                        <Plus size={18} className="text-white/90 group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                </div>

                {/* History List */}
                <div className="flex-1 overflow-y-auto px-3 py-2 space-y-4 custom-scrollbar">
                    <div>
                        <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Recent</p>
                        <div className="space-y-1">
                            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-sm text-left group">
                                <MessageSquare size={16} className="shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors" />
                                <span className="truncate text-slate-300 group-hover:text-white transition-colors">Complex Visa Rules</span>
                            </button>
                            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-sm text-left group">
                                <MessageSquare size={16} className="shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors" />
                                <span className="truncate text-slate-300 group-hover:text-white transition-colors">Employement Contract Review</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* User / Settings Area */}
                <div className="p-4 mt-auto border-t border-white/5 space-y-1">

                    <button
                        onClick={toggleLanguage}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors text-sm"
                    >
                        <Globe size={16} />
                        <span>{t('change_language')}</span>
                    </button>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 text-slate-400 hover:text-red-400 transition-colors text-sm"
                    >
                        <LogOut size={16} />
                        <span>{t('logout', 'Sign Out')}</span>
                    </button>

                    <div className="flex items-center gap-3 px-4 py-3 mt-2 rounded-xl bg-white/5 border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 border border-white/10 flex items-center justify-center">
                            <User size={14} className="text-slate-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-200 truncate">Sultan Al-M.</p>
                            <p className="text-[10px] text-amber-500 font-semibold truncate uppercase tracking-wider">Premium Plan</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

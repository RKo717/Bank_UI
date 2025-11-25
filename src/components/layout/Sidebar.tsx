import { Search, Handshake, Briefcase, Settings as SettingsIcon } from 'lucide-react';
import type { View } from '../../types';

interface SidebarProps {
    currentView: View;
    onChangeView: (view: View) => void;
}

export default function Sidebar({ currentView, onChangeView }: SidebarProps) {
    const menuItems = [
        { id: 'PROSPECT_LIST', label: 'Prospect', icon: Handshake, target: 'PROSPECT_LIST' },
        { id: 'MY_DEALS_LIST', label: 'My Deals', icon: Briefcase, target: 'MY_DEALS_LIST' },
        { id: 'SETTINGS', label: 'Settings', icon: SettingsIcon, target: 'SETTINGS' },
    ];

    // Helper to determine active state (including detail views)
    const isActive = (itemTarget: string) => {
        if (itemTarget === 'PROSPECT_LIST') return currentView === 'PROSPECT_LIST' || currentView === 'PROSPECT_DETAIL';
        if (itemTarget === 'MY_DEALS_LIST') return currentView === 'MY_DEALS_LIST' || currentView === 'MY_DEALS_DETAIL';
        return currentView === itemTarget;
    };

    return (
        <aside className="w-64 bg-primary-dark text-white flex flex-col h-screen sticky top-0 shrink-0 z-40">
            <div className="p-6 flex items-center gap-3">
                {/* Logo placeholder */}
                <div className="w-8 h-8 bg-gradient-to-br from-primary-light to-primary-main rounded-lg flex items-center justify-center shadow-lg border border-primary-light/30">
                    <span className="font-bold text-lg text-white">A</span>
                </div>
                <span className="font-heading font-bold text-xl tracking-tight">Antigravity</span>
            </div>

            <div className="px-4 mb-6">
                <button className="w-full flex items-center gap-3 px-4 py-3 text-neutral-300 hover:bg-primary-light/20 rounded-lg transition-colors group">
                    <Search size={20} className="group-hover:text-white transition-colors" />
                    <span className="font-medium group-hover:text-white transition-colors">Search</span>
                </button>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onChangeView(item.target as View)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive(item.target)
                            ? 'bg-primary-light text-white shadow-lg'
                            : 'text-neutral-400 hover:bg-primary-light/10 hover:text-white'
                            }`}
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-primary-light/20">
                <div className="flex items-center gap-3 px-4 py-3">
                    <div className="w-8 h-8 rounded-full bg-secondary-main flex items-center justify-center text-primary-dark font-bold shadow-md">
                        JD
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="text-sm font-medium text-white">John Doe</span>
                        <span className="text-xs text-neutral-400">Lender</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}

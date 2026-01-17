
import React from 'react';
import { MENU_ITEMS } from '../constants';
import { AppRole } from '../types';
import { LogOut } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: AppRole;
  tenantName: string;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role, tenantName, onLogout }) => {
  const filteredMenu = MENU_ITEMS.filter(item => item.roles.includes(role));

  return (
    <div className="w-64 bg-white border-r h-screen fixed left-0 top-0 flex flex-col shadow-sm">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <span className="p-1 px-2 bg-blue-600 text-white rounded-lg font-black shadow-md shadow-blue-100">M</span> Mediviz
        </h1>
        <p className="text-[10px] text-slate-500 mt-2 uppercase font-bold tracking-[0.1em]">
          {tenantName}
        </p>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 space-y-1">
        {filteredMenu.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-6 py-3.5 text-sm font-semibold transition-all group ${
              activeTab === item.id 
                ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <span className={`${activeTab === item.id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t bg-slate-50">
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-all border border-red-100"
        >
          <LogOut size={16} />
          Keluar Sistem
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

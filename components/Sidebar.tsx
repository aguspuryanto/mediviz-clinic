
import React from 'react';
import { MENU_ITEMS } from '../constants';
import { AppRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: AppRole;
  tenantName: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role, tenantName }) => {
  const filteredMenu = MENU_ITEMS.filter(item => item.roles.includes(role));

  return (
    <div className="w-64 bg-white border-r h-screen fixed left-0 top-0 flex flex-col shadow-sm">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <span className="p-1 bg-blue-600 text-white rounded">M</span> Mediviz
        </h1>
        <p className="text-xs text-slate-500 mt-1 uppercase font-semibold tracking-wider">
          {tenantName}
        </p>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        {filteredMenu.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === item.id 
                ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t bg-slate-50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs">
            {role.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate">Dr. John Doe</p>
            <p className="text-xs text-slate-500 capitalize">{role.replace('_', ' ').toLowerCase()}</p>
          </div>
        </div>
        <button className="w-full py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded transition-all">
          Keluar Sistem
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

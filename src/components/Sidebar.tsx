import React from 'react';
import { LayoutDashboard, Users, Calendar, Settings, ChevronRight, LogOut, Car } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'leads', icon: Users, label: 'Lead Listing' },
    { id: 'pipeline', icon: LayoutDashboard, label: 'Management' },
    { id: 'details', icon: Users, label: 'Lead Details' },
    { id: 'calendar', icon: Calendar, label: 'Schedule' },
  ];

  return (
    <aside className="w-64 h-screen bg-brand text-slate-300 flex flex-col border-r border-slate-800">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Car className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-white font-bold text-xl tracking-tight">DriveSync</h1>
          <p className="text-slate-500 text-[10px] uppercase tracking-widest font-semibold">HSR Motors</p>
        </div>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-accent/10 text-white font-medium" 
                  : "hover:bg-slate-800 hover:text-white"
              )}
            >
              <div className="flex items-center gap-3">
                <Icon className={cn("w-5 h-5", isActive ? "text-accent" : "text-slate-500 group-hover:text-slate-300")} />
                <span>{item.label}</span>
              </div>
              {isActive && (
                <motion.div layoutId="activeInd" className="w-1.5 h-1.5 bg-accent rounded-full" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 hover:text-white transition-colors group">
          <Settings className="w-5 h-5 text-slate-500 group-hover:text-slate-300" />
          <span>Settings</span>
        </button>
        
        <div className="mt-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50">
          <div className="flex items-center gap-3">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" 
              alt="User" 
              className="w-10 h-10 rounded-full border-2 border-slate-700"
            />
            <div className="flex-1 overflow-hidden">
              <p className="text-white text-sm font-medium truncate">Sarah Connor</p>
              <p className="text-slate-500 text-xs">Business Manager</p>
            </div>
            <button className="text-slate-500 hover:text-white">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

import React from 'react';
import { Bell, Search, Globe, ChevronDown, Sparkles } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full text-xs font-bold border border-blue-100">
          <Sparkles className="w-3 h-3 text-blue-500 fill-blue-500" />
          <span>DriveSync AI is active</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-slate-400 group cursor-pointer hover:text-slate-600 transition-colors">
          <Globe className="w-4 h-4" />
          <span className="text-xs font-semibold">HSR Motors - Bangalore South</span>
        </div>
        
        <div className="h-6 w-px bg-slate-200" />
        
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full relative transition-colors">
            <Bell className="w-5 h-5 text-slate-500" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
          
          <div className="flex items-center gap-3 pl-2 cursor-pointer group">
            <div className="text-right">
              <p className="text-sm font-bold text-slate-900 group-hover:text-accent transition-colors">Sarah Connor</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Business Manager</p>
            </div>
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" 
              className="w-9 h-9 rounded-full border-2 border-white shadow-sm"
              alt="Avatar"
            />
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

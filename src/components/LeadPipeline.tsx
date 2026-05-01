import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lead, LeadStatus, LeadSource } from '../types';
import { STATUS_COLORS } from '../constants';
import { 
  MoreVertical, MessageSquare, Phone, Clock, Zap, 
  Search, Filter, ArrowRight, TrendingUp, Mail 
} from 'lucide-react';
import { format } from 'date-fns';
import { calculateLeadScore, getNextAction } from '../utils';

interface LeadPipelineProps {
  leads: Lead[];
  onSelectLead: (lead: Lead) => void;
}

const LeadPipeline: React.FC<LeadPipelineProps> = ({ leads, onSelectLead }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<LeadSource | 'All'>('All');
  
  const columns = Object.values(LeadStatus);

  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         l.carModelInterest.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSource = sourceFilter === 'All' || l.source === sourceFilter;
    return matchesSearch && matchesSource;
  });

  return (
    <div className="flex flex-col h-[calc(100vh-180px)]">
      {/* Pipeline Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or car model..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/10 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select 
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/10 font-medium text-slate-600"
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as any)}
          >
            <option value="All">All Sources</option>
            {Object.values(LeadSource).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
           <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xs font-bold text-slate-500">Pipeline Value:</span>
              <span className="text-sm font-bold text-slate-900">$2.4M</span>
           </div>
           <div className="w-px h-4 bg-slate-200" />
           <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold text-slate-500">Hot Leads:</span>
              <span className="text-sm font-bold text-slate-900">{leads.filter(l => calculateLeadScore(l) > 70).length}</span>
           </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
        {columns.map((status) => {
          const columnLeads = filteredLeads.filter(l => l.status === status);
          return (
            <div key={status} className="flex-shrink-0 w-[340px] flex flex-col group">
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${STATUS_COLORS[status].split(' ')[0]}`} />
                  <h3 className="text-sm font-bold text-slate-700 tracking-tight flex items-center gap-2 uppercase tracking-widest text-[11px]">
                    {status}
                    <span className="text-[10px] text-slate-400 font-bold bg-slate-100 px-2 py-0.5 rounded-full">
                      {columnLeads.length}
                    </span>
                  </h3>
                </div>
                <button className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              {/* Column Container */}
              <div className="flex-1 bg-slate-100/30 rounded-3xl p-3 space-y-4 overflow-y-auto border border-dashed border-slate-200/50 group-hover:bg-slate-100/50 transition-colors scrollbar-hide">
                <AnimatePresence mode="popLayout">
                  {columnLeads.map((lead) => (
                    <LeadCard key={lead.id} lead={lead} onClick={() => onSelectLead(lead)} />
                  ))}
                </AnimatePresence>
                
                <button className="w-full py-4 bg-white/50 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-bold hover:bg-white hover:border-accent/40 hover:text-accent transition-all flex items-center justify-center gap-2 group/add">
                  <span className="text-lg group-hover/add:scale-125 transition-transform">+</span> Quick Create
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface LeadCardProps {
  lead: Lead;
  onClick: () => void;
}

const LeadCard: React.FC<LeadCardProps> = ({ lead, onClick }) => {
  const score = calculateLeadScore(lead);
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, shadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' }}
      className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm cursor-pointer group/card relative overflow-hidden"
      onClick={onClick}
    >
      {score > 75 && (
        <div className="absolute top-0 right-0">
          <div className="bg-amber-100 text-amber-700 text-[8px] font-bold px-2 py-0.5 rounded-bl-lg uppercase tracking-tighter flex items-center gap-1">
            <Zap className="w-2 h-2 fill-amber-500" /> Hot
          </div>
        </div>
      )}

      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center font-bold text-xs text-slate-700">
            {lead.customerName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 group-hover/card:text-accent transition-colors truncate max-w-[120px]">
              {lead.customerName}
            </h4>
            <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
              {lead.source}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
           <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
              <Clock className="w-3 h-3" />
              {format(lead.createdAt, 'MMM d')}
           </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs text-slate-500 font-medium mb-2 flex items-center gap-2">
           <ArrowRight className="w-3 h-3 text-accent" />
           {lead.carModelInterest}
        </p>
        
        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
           <p className="text-[10px] italic text-slate-500 leading-relaxed">
             "Smart Tip: {getNextAction(lead).substring(0, 40)}..."
           </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-50">
        <div className="flex items-center gap-3">
           <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${score > 70 ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-500'}`}>
              <Zap className={`w-3 h-3 ${score > 70 ? 'fill-amber-500' : ''}`} />
              {score}
           </div>
           <div className="flex items-center gap-1 text-slate-400">
              <MessageSquare className="w-3 h-3" />
              <span className="text-[10px] font-bold">{lead.notes.length}</span>
           </div>
        </div>
        <div className="flex items-center gap-1.5">
           <button className="p-1.5 bg-slate-50 text-slate-400 hover:bg-accent hover:text-white rounded-lg transition-all">
              <Phone className="w-3 h-3" />
           </button>
           <button className="p-1.5 bg-slate-50 text-slate-400 hover:bg-accent hover:text-white rounded-lg transition-all">
              <Mail className="w-3 h-3" />
           </button>
        </div>
      </div>
    </motion.div>
  );
};

export default LeadPipeline;


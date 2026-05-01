import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, UserCheck, MessageSquare, Phone, Mail, ExternalLink, Calendar, Zap } from 'lucide-react';
import { Lead, LeadStatus } from '../types';
import { MOCK_LEADS, STATUS_COLORS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';
import { calculateLeadScore } from '../utils';

interface LeadListingProps {
  onSelectLead: (lead: Lead) => void;
}

const LeadListing: React.FC<LeadListingProps> = ({ onSelectLead }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All');

  const filteredLeads = MOCK_LEADS.filter(lead => {
    const matchesSearch = lead.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         lead.carModelInterest.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Lead Registry</h2>
          <p className="text-slate-500 mt-1">Centralized command for tracking and managing multi-channel lead intake.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-accent transition-colors" />
            <input 
              type="text" 
              placeholder="Search by customer or car model..."
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent w-full md:w-72 transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <div className="p-2.5 bg-white border border-slate-200 rounded-xl shadow-sm">
               <Filter className="w-4 h-4 text-slate-400" />
            </div>
            <select 
              className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/10 font-bold text-slate-600 appearance-none min-w-[140px] shadow-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="All">All Stages</option>
              {Object.values(LeadStatus).map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          
          <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-lg shadow-slate-900/10 hover:bg-black transition-all flex items-center gap-2">
             Export Leads
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Contact Identity</th>
                <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Inquiry Context</th>
                <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Platform</th>
                <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Stage</th>
                <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">Lead Score</th>
                <th className="px-8 py-5 text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold text-right">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence mode="popLayout">
                {filteredLeads.map((lead) => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={lead.id} 
                    className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                    onClick={() => onSelectLead(lead)}
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-xs ring-2 ring-transparent group-hover:ring-accent/10 transition-all">
                          {lead.customerName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 group-hover:text-accent transition-colors">{lead.customerName}</p>
                          <p className="text-xs text-slate-500 font-medium">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-700">{lead.carModelInterest}</span>
                        <span className="text-[10px] text-slate-400 font-medium uppercase mt-1">{format(lead.createdAt, 'MMM d, yyyy')}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg uppercase tracking-wider">{lead.source}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border ${STATUS_COLORS[lead.status]}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-bold ${calculateLeadScore(lead) > 70 ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}>
                           <Zap className={`w-3.5 h-3.5 ${calculateLeadScore(lead) > 70 ? 'fill-amber-500' : ''}`} />
                           {calculateLeadScore(lead)}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-accent hover:border-accent hover:shadow-lg hover:shadow-accent/5 transition-all">
                          <Phone className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-accent hover:border-accent hover:shadow-lg hover:shadow-accent/5 transition-all">
                          <Mail className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        {filteredLeads.length === 0 && (
          <div className="py-24 text-center bg-slate-50/50">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-sm">
               <Search className="w-8 h-8 text-slate-200" />
            </div>
            <p className="text-slate-900 font-bold">No Records Found</p>
            <p className="text-slate-400 text-sm mt-1">Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper for "UI flavor"
const CarIcon = ({ model, className }: { model: string, className?: string }) => {
  return <div className={`p-1.5 bg-slate-50 rounded-md ${className}`}>
    <ExternalLink className="w-3 h-3" />
  </div>
}

export default LeadListing;

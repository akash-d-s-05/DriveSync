import React, { useState } from 'react';
import { Lead } from '../types';
import { MOCK_LEADS, STATUS_COLORS, MOCK_USERS } from '../constants';
import { format } from 'date-fns';
import { 
  Phone, Mail, Calendar, MessageSquare, Zap, Sparkles, 
  ChevronRight, Car, User, MapPin, Edit3, ShieldCheck, Search
} from 'lucide-react';
import { calculateLeadScore, getNextAction } from '../utils';

interface LeadDetailsScreenProps {
  leads: Lead[];
  lead: Lead | null;
  onUpdateLead: (lead: Lead) => void;
  onSelectLead: (lead: Lead) => void;
}

const LeadDetailsScreen: React.FC<LeadDetailsScreenProps> = ({ leads, lead, onUpdateLead, onSelectLead }) => {
  const [explorerSearch, setExplorerSearch] = useState('');

  const filteredLeads = leads.filter(l => 
    l.customerName.toLowerCase().includes(explorerSearch.toLowerCase()) ||
    l.carModelInterest.toLowerCase().includes(explorerSearch.toLowerCase())
  );

  return (
    <div className="flex gap-6 h-[calc(100vh-140px)] -mt-2">
      {/* Sidebar Explorer */}
      <div className="w-80 flex flex-col gap-4 shrink-0">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" />
            Lead Explorer
          </h4>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Filter interested leads..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-100 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-accent/10 transition-all"
              value={explorerSearch}
              onChange={(e) => setExplorerSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 scrollbar-hide pr-1">
          {filteredLeads.map((l) => {
            const isSelected = lead?.id === l.id;
            const score = calculateLeadScore(l);
            return (
              <button
                key={l.id}
                onClick={() => onSelectLead(l)}
                className={`w-full text-left p-4 rounded-2xl border transition-all group ${
                  isSelected 
                    ? 'bg-brand border-brand shadow-lg transform scale-[1.02]' 
                    : 'bg-white border-slate-200 hover:border-accent/30 hover:bg-slate-50/50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[9px] font-bold uppercase tracking-widest ${isSelected ? 'text-slate-400' : 'text-slate-400'}`}>
                    {l.source}
                  </span>
                  <div className={`flex items-center gap-1 ${score > 70 ? 'text-amber-400' : isSelected ? 'text-slate-500' : 'text-slate-400'}`}>
                    <Zap className={`w-3 h-3 ${score > 70 ? 'fill-amber-400' : ''}`} />
                    <span className="text-[10px] font-bold">{score}</span>
                  </div>
                </div>
                <h5 className={`text-sm font-bold truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>{l.customerName}</h5>
                <p className={`text-[11px] font-medium mt-1 ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>{l.carModelInterest}</p>
                
                {isSelected && (
                  <div className="mt-3 pt-3 border-t border-slate-700 flex items-center justify-between">
                    <span className="text-[10px] text-accent font-bold">Currently Viewing</span>
                    <ChevronRight className="w-3 h-3 text-slate-500" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail Area */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pr-2">
        {!lead ? (
          <div className="flex flex-col items-center justify-center h-full bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <User className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Select a Lead</h3>
            <p className="text-slate-500 max-w-sm">Choose an interested lead from the explorer on the left to view detailed metrics and history.</p>
          </div>
        ) : (
          <div className="space-y-8 pb-12">
            {/* Hero Header */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-brand text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-xl shadow-brand/20">
                    {lead.customerName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-bold tracking-tight text-slate-900">{lead.customerName}</h2>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${STATUS_COLORS[lead.status]}`}>
                        {lead.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-slate-500 text-sm">
                      <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> {lead.email}</div>
                      <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> {lead.phone}</div>
                      <div className="flex items-center gap-2 font-bold text-slate-900"><Car className="w-4 h-4 text-accent" /> {lead.carModelInterest}</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                   <button className="px-6 py-3 bg-accent text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all flex items-center gap-2">
                     <Phone className="w-4 h-4" /> Start Call
                   </button>
                   <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-black transition-all flex items-center gap-2">
                     <Edit3 className="w-4 h-4" /> Edit Profile
                   </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Left Col: Activity & Insights */}
              <div className="xl:col-span-2 space-y-8">
                {/* AI Insights Card */}
                <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-blue-100/80">Intelligent Recommendation</p>
                          <h4 className="text-xl font-bold">Strategy for Engagement</h4>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                         <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/10">
                            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                            <span className="text-sm font-bold">{calculateLeadScore(lead)} Health</span>
                         </div>
                      </div>
                    </div>
                    
                    <div className="p-6 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm mb-6">
                       <p className="text-lg font-medium leading-relaxed italic">
                         "{getNextAction(lead)}"
                       </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                       {[
                         { label: 'Buying Intent', val: 'High', color: 'bg-green-400' },
                         { label: 'Price Sensitivity', val: 'Medium', color: 'bg-amber-400' },
                         { label: 'Likely Close', val: '14 Days', color: 'bg-blue-400' }
                       ].map((bit, i) => (
                         <div key={i} className="p-3 bg-white/5 rounded-xl">
                            <p className="text-[10px] uppercase font-bold text-blue-200 mb-1">{bit.label}</p>
                            <div className="flex items-center gap-2">
                               <div className={`w-1.5 h-1.5 rounded-full ${bit.color}`} />
                               <span className="text-sm font-bold">{bit.val}</span>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
                </div>

                {/* Activity Section */}
                <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                   <div className="flex items-center justify-between mb-8">
                     <h4 className="text-xl font-bold text-slate-900">Timeline</h4>
                     <div className="flex gap-2 text-xs font-bold">
                        <span className="text-slate-400 uppercase tracking-widest">{lead.notes.length} Activity Logs</span>
                     </div>
                   </div>

                   <div className="space-y-8">
                      {lead.notes.map((note, i) => (
                        <div key={note.id} className="flex gap-6">
                          <div className="flex flex-col items-center">
                             <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shrink-0">
                                <MessageSquare className="w-5 h-5 text-slate-400" />
                             </div>
                             {i !== lead.notes.length - 1 && <div className="w-0.5 h-full bg-slate-100 my-2" />}
                          </div>
                          <div className="flex-1 pb-8">
                             <div className="flex items-center justify-between mb-2">
                                <p className="text-sm font-bold text-slate-900">{note.authorName}</p>
                                <p className="text-xs text-slate-400">{format(note.createdAt, 'MMM d, yyyy')}</p>
                             </div>
                             <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 text-slate-700 text-sm">
                                {note.content}
                             </div>
                          </div>
                        </div>
                      ))}
                      {lead.notes.length === 0 && (
                         <div className="text-center py-12 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-100">
                            <p className="text-slate-400 font-medium italic">No communication history.</p>
                         </div>
                      )}
                   </div>
                </section>
              </div>

              {/* Right Col: Metadata */}
              <div className="space-y-8">
                 <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
                    <h4 className="font-bold text-slate-900">Identity & Assignment</h4>
                    <div className="space-y-4">
                       <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400">Agent</span>
                          <span className="font-bold">{MOCK_USERS.find(u => u.id === lead.assignedTo)?.name || 'Unassigned'}</span>
                       </div>
                       <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400">Platform</span>
                          <span className="font-bold uppercase text-[10px] px-2 py-1 bg-slate-100 rounded">{lead.source}</span>
                       </div>
                    </div>
                 </div>

                 <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl overflow-hidden relative group">
                    <Car className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 group-hover:text-white/10 transition-all duration-700" />
                    <div className="relative z-10">
                      <h4 className="font-bold mb-4">Preferred Vehicle</h4>
                      <p className="text-2xl font-bold text-white mb-2">{lead.carModelInterest}</p>
                      <div className="w-12 h-1 bg-accent rounded-full mb-6" />
                      <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all border border-white/10">
                        View Technical Specs
                      </button>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadDetailsScreen;

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, Phone, Mail, MapPin, Calendar, Clock, Edit2, CheckCircle, 
  AlertCircle, MessageSquare, Plus, History, UserPlus, Trash2,
  Sparkles, Zap
} from 'lucide-react';
import { Lead, LeadStatus, Note } from '../types';
import { STATUS_COLORS, MOCK_USERS } from '../constants';
import { format } from 'date-fns';
import { calculateLeadScore, getNextAction } from '../utils';

interface LeadDetailsProps {
  lead: Lead;
  onClose: () => void;
  onUpdate: (updatedLead: Lead) => void;
}

const LeadDetails: React.FC<LeadDetailsProps> = ({ lead, onClose, onUpdate }) => {
  const [newNote, setNewNote] = useState('');
  
  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const note: Note = {
      id: Math.random().toString(36).substr(2, 9),
      content: newNote,
      authorId: 'u1', // Logged in user mock
      authorName: 'Alex Rivera',
      createdAt: Date.now()
    };
    onUpdate({
      ...lead,
      notes: [note, ...lead.notes]
    });
    setNewNote('');
  };

  const handleStatusChange = (newStatus: LeadStatus) => {
    onUpdate({ ...lead, status: newStatus });
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-y-0 right-0 w-[500px] bg-white shadow-2xl z-50 border-l border-slate-200 flex flex-col"
    >
      {/* Header */}
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-brand text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-brand/20">
            {lead.customerName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-slate-900">{lead.customerName}</h3>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-0.5">Inquiry via {lead.source}</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-200"
        >
          <X className="w-5 h-5 text-slate-400" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
        {/* Actions Bar */}
        <div className="flex items-center gap-3">
          <button className="flex-1 py-3 bg-accent text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 active:scale-95">
            <Phone className="w-4 h-4" /> Start Call
          </button>
          <button className="flex-1 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-black transition-all active:scale-95">
            <Mail className="w-4 h-4" /> Email Prospect
          </button>
        </div>

        {/* Status management */}
        <section>
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">Pipeline Position</label>
          <div className="flex flex-wrap gap-2">
            {Object.values(LeadStatus).map((status) => (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-all ${
                  lead.status === status 
                    ? `${STATUS_COLORS[status]} shadow-md scale-105 border-transparent` 
                    : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </section>

        {/* Automation Features */}
        <section className="bg-gradient-to-br from-indigo-600 via-blue-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                   <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-100/80">Strategy Wingman</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 rounded-full backdrop-blur-md border border-white/10">
                <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                <span className="text-xs font-bold">{calculateLeadScore(lead)} Quality</span>
              </div>
            </div>
            <p className="text-blue-50 text-sm font-medium leading-relaxed italic bg-white/10 p-5 rounded-2xl border border-white/5 backdrop-blur-sm">
              "{getNextAction(lead)}"
            </p>
          </div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none" />
        </section>

        {/* Lead Info */}
        <section className="grid grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Car Interest</label>
            <p className="text-sm font-semibold">{lead.carModelInterest}</p>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Created At</label>
            <p className="text-sm font-semibold">{format(lead.createdAt, 'MMM d, yyyy')}</p>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Assigned To</label>
            <div className="flex items-center gap-2 mt-1">
              <img 
                src={MOCK_USERS.find(u => u.id === lead.assignedTo)?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=none'} 
                className="w-5 h-5 rounded-full"
                alt="Assignee"
              />
              <span className="text-sm font-semibold">{MOCK_USERS.find(u => u.id === lead.assignedTo)?.name || 'Unassigned'}</span>
            </div>
          </div>
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Phone</label>
            <p className="text-sm font-semibold">{lead.phone}</p>
          </div>
        </section>

        {/* Collaboration/Notes */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <MessageSquare className="w-3 h-3" /> External Communications & Notes
            </label>
            <span className="text-[10px] text-slate-400 font-medium">{lead.notes.length} entries</span>
          </div>
          
          <div className="space-y-3">
            <div className="relative">
              <textarea 
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Type a new note or update..."
                className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm min-h-[100px] focus:outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all resize-none"
              />
              <button 
                onClick={handleAddNote}
                className="absolute bottom-3 right-3 p-2 bg-accent text-white rounded-lg hover:bg-blue-600 shadow-sm"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 mt-6">
              {lead.notes.map((note) => (
                <div key={note.id} className="relative pl-6 border-l-2 border-slate-100 pb-2">
                  <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-slate-300" />
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-bold text-slate-900">{note.authorName}</p>
                    <p className="text-[10px] text-slate-400">{format(note.createdAt, 'MMM d, h:mm a')}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg text-sm text-slate-700 leading-relaxed">
                    {note.content}
                  </div>
                </div>
              ))}
              {lead.notes.length === 0 && (
                <div className="text-center py-6 border-2 border-dashed border-slate-100 rounded-xl">
                  <History className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                  <p className="text-xs text-slate-400">No communication history yet.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2 text-xs font-bold">
          <Trash2 className="w-4 h-4" /> Archive Lead
        </button>
        <button className="px-6 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-brand transition-colors">
          Save Changes
        </button>
      </div>
    </motion.div>
  );
};

export default LeadDetails;

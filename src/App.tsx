/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import LeadListing from './components/LeadListing';
import LeadDetails from './components/LeadDetails';
import LeadPipeline from './components/LeadPipeline';
import LeadDetailsScreen from './components/LeadDetailsScreen';
import { Lead } from './types';
import { MOCK_LEADS } from './constants';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar as CalendarIcon, MousePointer2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);

  const handleUpdateLead = useCallback((updatedLead: Lead) => {
    setLeads(prev => prev.map(l => l.id === updatedLead.id ? updatedLead : l));
    setSelectedLead(updatedLead);
  }, []);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <Header />
        
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <Dashboard />
              </motion.div>
            )}

            {activeTab === 'leads' && (
              <motion.div
                key="leads"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <LeadListing onSelectLead={setSelectedLead} />
              </motion.div>
            )}

            {activeTab === 'pipeline' && (
              <motion.div
                key="pipeline"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-6">
                  <h2 className="text-2xl font-bold tracking-tight">Active Pipeline</h2>
                  <p className="text-slate-500 text-sm">Drag and drop leads to update their status in the sales workflow.</p>
                </div>
                <LeadPipeline leads={leads} onSelectLead={setSelectedLead} />
              </motion.div>
            )}

            {activeTab === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <LeadDetailsScreen 
                  leads={leads}
                  lead={selectedLead} 
                  onUpdateLead={handleUpdateLead} 
                  onSelectLead={(l) => { setSelectedLead(l); setActiveTab('details'); }}
                />
              </motion.div>
            )}

            {activeTab === 'calendar' && (
              <motion.div
                key="calendar"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center justify-center py-40 bg-white rounded-2xl border-2 border-dashed border-slate-200"
              >
                <CalendarIcon className="w-16 h-16 text-slate-100 mb-4" />
                <h3 className="text-xl font-bold text-slate-400">Calendar Integration</h3>
                <p className="text-slate-400 text-sm mt-2">Coming soon in DriveSync v2.0</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Global Real-time Notification Mock */}
        <div className="absolute bottom-6 left-6 z-30">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9, y: 20 }}
             animate={{ opacity: 1, scale: 1, y: 0 }}
             className="bg-brand text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-slate-700"
           >
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <div className="flex flex-col">
               <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Live Agent Activity</span>
               <span className="text-xs font-medium text-slate-200 truncate max-w-[200px]">Jordan Smith updated Lead #l2</span>
             </div>
           </motion.div>
        </div>
      </main>

      <AnimatePresence>
        {selectedLead && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLead(null)}
              className="fixed inset-0 bg-brand/40 backdrop-blur-sm z-40"
            />
            <LeadDetails 
              lead={selectedLead} 
              onClose={() => setSelectedLead(null)} 
              onUpdate={handleUpdateLead}
            />
          </>
        )}
      </AnimatePresence>

      {/* Floating Action Button for prompt mockup hint */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 w-14 h-14 bg-white text-brand rounded-full shadow-2xl flex items-center justify-center border border-slate-200 z-30 group"
        onClick={() => {
          alert("Figma AI Prompt copied! Ready for your mockup assignment.");
        }}
      >
        <MousePointer2 className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </motion.button>
    </div>
  );
}


import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Crosshair, Terminal, Sparkles, CheckCircle, Shield, AlertCircle, ArrowUpRight, Radio, Trash2, Download, Copy, Lock, Unlock, Search, Eye } from 'lucide-react';

interface CoCreationSubmission {
  id: string;
  name: string;
  email: string;
  manifesto: string;
  timestamp: string;
}

const mockInitialTransmissions: CoCreationSubmission[] = [
  {
    id: 'mock-1',
    name: 'NEURAL NEXUS LABS',
    email: 'uplink@neuralnexus.io',
    manifesto: 'Forging a decentralized multi-agent swarm mapping global climate metrics onto standard vectors.',
    timestamp: '18:42:05'
  },
  {
    id: 'mock-2',
    name: 'CYBER CHRONICLES',
    email: 'neon_rider@nexus.net',
    manifesto: 'An immersive cyberpunk retro-future simulation engine using stateful react loops and canvas filters.',
    timestamp: '17:15:30'
  },
  {
    id: 'mock-3',
    name: 'AETHER DIGITAL',
    email: 'contact@aether.design',
    manifesto: 'A gesture-controlled spatial dashboard allowing users to visualize deep neural network weight tensors.',
    timestamp: '15:08:12'
  }
];

export default function CoCreationPortal() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [manifesto, setManifesto] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLogs, setSubmitLogs] = useState<string[]>([]);
  const [activeLogIndex, setActiveLogIndex] = useState(-1);
  const [transmissions, setTransmissions] = useState<CoCreationSubmission[]>(() => {
    try {
      const stored = localStorage.getItem('co_creation_transmissions');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.length > 0) return parsed;
      }
      return mockInitialTransmissions;
    } catch {
      return mockInitialTransmissions;
    }
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<'send' | 'decrypt'>('send');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const checkRole = () => {
      const role = localStorage.getItem('portfolio_user_role');
      setIsAdmin(role === 'admin');
    };
    checkRole();
    window.addEventListener('storage', checkRole);
    return () => window.removeEventListener('storage', checkRole);
  }, []);

  const [isReadoutsExpanded, setIsReadoutsExpanded] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Simulation sequence logs
  const simulationSteps = [
    'establishing workspace uplink...',
    'validating quantum signature integrity...',
    'encrypting transmission chunk parameters...',
    'injecting manifesto into the digital matrix...',
    'broadcasting core payload to studio beacon...',
    'handshake secured // quantum transmission successful.'
  ];

  useEffect(() => {
    if (isSubmitting && activeLogIndex < simulationSteps.length) {
      const timer = setTimeout(() => {
        setSubmitLogs(prev => [...prev, simulationSteps[activeLogIndex]]);
        setActiveLogIndex(prev => prev + 1);
      }, 750);
      return () => clearTimeout(timer);
    } else if (isSubmitting && activeLogIndex === simulationSteps.length) {
      // Done submitting
      const timer = setTimeout(() => {
        const newSubmission: CoCreationSubmission = {
          id: `trans-${Date.now()}`,
          name: name.trim(),
          email: email.trim(),
          manifesto: manifesto.trim(),
          timestamp: new Date().toLocaleTimeString()
        };
        // Keep up to 100 entries so admins don't lose them
        const updated = [newSubmission, ...transmissions].slice(0, 100);
        setTransmissions(updated);
        localStorage.setItem('co_creation_transmissions', JSON.stringify(updated));

        // Reset inputs
        setName('');
        setEmail('');
        setManifesto('');
        setIsSubmitting(false);
        setActiveLogIndex(-1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitting, activeLogIndex, transmissions]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError('Identity verification failed: Name field must be populated.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setFormError('Communication link failure: Enter a valid secure uplink email.');
      return;
    }
    if (!manifesto.trim() || manifesto.length < 10) {
      setFormError('Manifesto payload empty: Provide a concept of at least 10 characters.');
      return;
    }

    setIsSubmitting(true);
    setSubmitLogs([]);
    setActiveLogIndex(0);
  };

  const handleDeleteTransmission = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = transmissions.filter(t => t.id !== id);
    setTransmissions(updated);
    localStorage.setItem('co_creation_transmissions', JSON.stringify(updated));
  };

  const handleCopyText = (id: string, text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(transmissions, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'secure_uplink_transmissions.json';

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <section 
      id="co-creation" 
      className="relative min-h-screen bg-transparent dark:bg-[#0a0605] text-[#2c2d42] dark:text-amber-50/90 py-24 sm:py-32 px-6 overflow-hidden flex items-center border-t border-b border-gray-200/50 dark:border-purple-950/10 transition-colors duration-300"
    >
      {/* Background glowing gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Deep background mesh grid */}
        <div 
          className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03] bg-gradient-drift bg-[size:40px_40px] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(to right, #8b5cf6 1px, transparent 1px), linear-gradient(to bottom, #8b5cf6 1px, transparent 1px)'
          }}
        />
        
        {/* Subtle slow-moving radial gradient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-radial-pulse filter blur-[130px] opacity-40 z-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(59, 130, 246, 0.08) 50%, transparent 100%)'
          }}
        />
        
        {/* Elegant top side background lines */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#d946ef]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#3b82f6]/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column (The Call to Action) */}
        <div className="lg:col-span-6 flex flex-col justify-center items-center text-center space-y-8">
          
          {/* Label Indicator / Floating Metadata */}
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ec4899] animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-[#d946ef] dark:text-[#ec4899] font-bold uppercase">
              SECURE CONTACT PORTAL
            </span>
          </div>

          {/* Title Area */}
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-6xl font-black tracking-tight leading-none text-gray-900 dark:text-white selection:bg-[#ec4899]/35 text-center">
              <span className="bg-gradient-to-br from-neutral-800 via-neutral-600 to-neutral-400 dark:from-neutral-100 dark:via-neutral-300 dark:to-slate-500 bg-clip-text text-transparent font-sans">
                CONTACT
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#ff007f] via-[#6366f1] via-[#06b6d4] to-[#ff007f] bg-[size:200%_auto] animate-textShimmer bg-clip-text text-transparent font-sans">
                ME
              </span>
            </h2>
            
            {/* Subtitle */}
            <p className="text-gray-600 dark:text-gray-400 font-sans text-base sm:text-lg max-w-lg leading-relaxed font-light mx-auto">
              Got a paradigm-shifting concept, project query, or a collaborative venture in mind? Send your manifesto through this secure uplink to spark the next evolution.
            </p>
          </div>

          {/* Live Analytics Counter element */}
          <div className="pt-6 border-t border-purple-950/25 w-full max-w-sm mx-auto">
            <div className="bg-white/80 dark:bg-[#0b0811] border border-gray-200/60 dark:border-[#2d1b46]/40 rounded-2xl p-4 flex items-center space-x-4 text-left shadow-xs">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
              <div className="flex-1 font-mono text-xs">
                <div className="flex items-center justify-between text-gray-400 dark:text-gray-500 mb-0.5">
                  <span>SYSTEM MATRIX</span>
                  <span className="text-emerald-500 dark:text-emerald-400 font-bold">OPERATIONAL</span>
                </div>
                <div className="text-gray-800 dark:text-slate-100 font-bold tracking-wide">
                  3 ALLOCATED SLOTS AVAILABLE
                </div>
              </div>
            </div>
          </div>

          {/* Transmissions Feed (if any exist) with expansion toggle */}
          {transmissions.length > 0 && (
            <div className="hidden sm:block space-y-3 pt-4 w-full max-w-md mx-auto text-left">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono tracking-wider font-bold text-gray-500 block uppercase">
                  LATENT BEACON READOUTS
                </span>
                {transmissions.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setIsReadoutsExpanded(!isReadoutsExpanded)}
                    className="text-[9px] font-mono font-bold text-[#ec4899] dark:text-[#06b6d4] hover:text-[#ff007f] transition-all focus:outline-none uppercase flex items-center space-x-1 cursor-pointer"
                  >
                    <span>{isReadoutsExpanded ? 'Collapse Feed ▴' : 'Expand Feed ▾'}</span>
                  </button>
                )}
              </div>
              
              <div className="space-y-2">
                <AnimatePresence initial={false}>
                  {(isReadoutsExpanded ? transmissions : transmissions.slice(0, 2)).map((item) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      key={item.id}
                      className="p-3.5 bg-white/70 dark:bg-[#0a0710]/40 hover:bg-purple-50/60 dark:hover:bg-[#110125]/50 border border-gray-200 dark:border-[#2d1b46]/20 hover:border-purple-300 dark:hover:border-[#a855f7]/30 rounded-xl flex items-start justify-between gap-3 transition-colors duration-300 shadow-xs"
                    >
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <Terminal size={11} className="text-[#a855f7]" />
                          <span className="font-mono text-[10px] font-bold text-gray-700 dark:text-slate-300">{item.name}</span>
                        </div>
                        <p className={`font-sans text-xs text-gray-500 dark:text-slate-400 leading-relaxed ${isReadoutsExpanded ? '' : 'truncate max-w-xs'}`}>
                          {item.manifesto}
                        </p>
                      </div>
                      <span className="font-mono text-[9px] text-[#ff007f] dark:text-[#06b6d4] opacity-80 shrink-0 self-start">{item.timestamp}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

        </div>

        {/* Right Column (The Interactive Portal Card) */}
        <div className="lg:col-span-6">
          <div className="relative">
            {/* Outer design accents */}
            <div className="absolute -top-6 -right-6 w-12 h-12 border-t-2 border-r-2 border-[#ff007f]/40 rounded-tr-3xl pointer-events-none" />
            <div className="absolute -bottom-6 -left-6 w-12 h-12 border-b-2 border-l-2 border-[#06b6d4]/40 rounded-bl-3xl pointer-events-none" />
            
            {/* Main glassmorphic card */}
            <div className="backdrop-blur-xl bg-white/90 dark:bg-neutral-950/50 border border-gray-200 dark:border-white/5 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
              
              {/* Submission Overlay screen */}
              <AnimatePresence>
                {isSubmitting && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white dark:bg-[#040207] z-30 p-8 flex flex-col justify-between"
                  >
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-gray-200 dark:border-purple-950/40 pb-4">
                        <div className="flex items-center space-x-2">
                          <Radio size={14} className="text-[#ff007f] animate-pulse" />
                          <span className="font-mono text-xs font-bold text-[#ff007f] tracking-widest uppercase">
                            BROADCASTING TRANSMISSION
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-gray-500">CH_409_TRANS</span>
                      </div>

                      {/* Display Log list with typing simulation */}
                      <div className="space-y-3 font-mono text-xs text-gray-750 dark:text-slate-300 h-64 overflow-y-auto">
                        {submitLogs.map((log, i) => (
                          <div key={i} className="flex items-start space-x-2 animate-fade-in">
                            <span className="text-[#06b6d4] shrink-0">{`>`}</span>
                            <span className={i === submitLogs.length - 1 ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-500 dark:text-slate-400'}>
                              {log}
                            </span>
                          </div>
                        ))}
                        {activeLogIndex < simulationSteps.length && (
                          <div className="flex items-center space-x-1.5 font-sans">
                            <span className="text-[#06b6d4] shrink-0 font-mono">{`>`}</span>
                            <span className="w-1.5 h-3.5 bg-purple-500 animate-pulse shrink-0" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom loading status */}
                    <div className="flex items-center justify-between border-t border-gray-200 dark:border-purple-950/20 pt-4">
                      <div className="flex items-center space-x-3">
                        <div className="relative w-5 h-5">
                          <div className="absolute inset-0 rounded-full border-2 border-gray-200 dark:border-purple-950" />
                          <div className="absolute inset-0 rounded-full border-2 border-[#ff007f] border-t-transparent animate-spin" />
                        </div>
                        <span className="font-mono text-[10px] text-gray-400 dark:text-gray-500 tracking-wide">
                          TRANSMISSION SEQUENCER ACTIVE...
                        </span>
                      </div>
                      <span className="font-sans text-xs text-gray-500 font-bold">
                        {Math.round((activeLogIndex / simulationSteps.length) * 100)}%
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Admin Tab Switcher if they are logged in as admin */}
              {isAdmin && (
                <div className="flex items-center space-x-1.5 p-1 bg-gray-100/80 dark:bg-neutral-900/60 border border-gray-200 dark:border-[#2d1b46]/30 rounded-2xl mb-8 relative z-20">
                  <button
                    type="button"
                    onClick={() => setActiveTab('send')}
                    className={`flex-1 transition-all py-2 rounded-xl font-mono text-[10px] font-bold uppercase flex items-center justify-center space-x-1.5 cursor-pointer ${
                      activeTab === 'send'
                        ? 'bg-purple-100 dark:bg-[#a855f7]/20 text-purple-700 dark:text-white border border-purple-200 dark:border-[#a855f7]/30 shadow-inner'
                        : 'text-gray-500 hover:text-gray-700 dark:hover:text-slate-300 border border-transparent'
                    }`}
                  >
                    <Crosshair size={11} className={activeTab === 'send' ? 'text-[#a855f7]' : ''} />
                    <span>SECURE SEND</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('decrypt')}
                    className={`flex-1 transition-all py-2 rounded-xl font-mono text-[10px] font-bold uppercase flex items-center justify-center space-x-1.5 cursor-pointer ${
                      activeTab === 'decrypt'
                        ? 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30'
                        : 'text-gray-500 hover:text-gray-700 dark:hover:text-slate-300 border border-transparent'
                    }`}
                  >
                    <Terminal size={11} className={activeTab === 'decrypt' ? 'text-cyan-400 animate-pulse' : ''} />
                    <span>DECRYPTED ({transmissions.length})</span>
                  </button>
                </div>
              )}

              {activeTab === 'decrypt' && isAdmin ? (
                // ADMIN DECRYPTOR VIEW
                <div className="space-y-6 relative z-20 min-h-[440px] flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Header with quick count and export action */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 dark:border-purple-950/20 pb-4">
                      <div>
                        <span className="text-[10px] font-mono tracking-widest text-[#06b6d4] font-bold uppercase flex items-center gap-1">
                          <Shield size={11} className="text-cyan-450 dark:text-cyan-400 animate-pulse" />
                          ADMIN ACCESS GRANTED
                        </span>
                        <h3 className="text-lg font-bold font-sans text-gray-900 dark:text-white mt-1">UPLINK TRANSMISSIONS</h3>
                      </div>
                      
                      <button
                        type="button"
                        onClick={handleExportData}
                        className="self-start sm:self-auto font-mono text-[9px] font-bold text-cyan-600 dark:text-[#06b6d4] hover:text-cyan-700 dark:hover:text-white border border-cyan-400/30 dark:border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10 px-3 py-1.5 rounded-xl flex items-center space-x-1 transition-all cursor-pointer"
                      >
                        <Download size={10} />
                        <span>EXPORT (JSON)</span>
                      </button>
                    </div>

                    {/* Filter query input */}
                    <div className="relative">
                      <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="FILTER BY CO-CREATOR / EMAIL / MANIFESTO..."
                        className="w-full bg-gray-50 dark:bg-neutral-900/40 border border-gray-250 dark:border-[#2d1b46]/40 focus:border-cyan-500 rounded-xl py-2 px-10 text-xs font-mono text-gray-800 dark:text-white focus:outline-none placeholder-gray-400 focus:ring-0 uppercase tracking-wider"
                      />
                    </div>

                    {/* Transmissions database list container */}
                    <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1 select-text scrollbar-thin scrollbar-thumb-purple-900/40">
                      {transmissions.filter(t => 
                        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        t.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        t.manifesto.toLowerCase().includes(searchQuery.toLowerCase())
                      ).length === 0 ? (
                        <div className="p-8 border border-gray-150 dark:border-[#2d1b46]/20 bg-gray-50/40 dark:bg-[#07050a]/40 rounded-2xl text-center space-y-2">
                          <AlertCircle size={20} className="text-gray-400 mx-auto" />
                          <p className="font-mono text-xs text-gray-450 dark:text-gray-400 font-bold uppercase">NO SECURE UPLINKS MATCH PARAMETERS</p>
                          <p className="font-sans text-[11px] text-gray-500">Wait for developers or visitors to transmit a manifesto payload.</p>
                        </div>
                      ) : (
                        transmissions.filter(t => 
                          t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.manifesto.toLowerCase().includes(searchQuery.toLowerCase())
                        ).map((item) => (
                          <div 
                            key={item.id} 
                            className="p-4 bg-gray-50/50 dark:bg-[#08050e]/80 hover:bg-purple-50/30 dark:hover:bg-[#110620]/60 border border-gray-200 dark:border-[#2d1b46]/30 hover:border-cyan-500/30 rounded-2xl space-y-3 transition-all duration-300 group"
                          >
                            <div className="flex items-start justify-between gap-3 border-b border-gray-200 dark:border-purple-950/20 pb-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                  <span className="font-mono text-xs font-bold text-gray-800 dark:text-slate-200 uppercase truncate block">
                                    {item.name}
                                  </span>
                                </div>
                                <span className="font-mono text-[9px] text-gray-550 dark:text-gray-500 lowercase select-all block truncate mt-0.5">
                                  {item.email}
                                </span>
                              </div>
                              <span className="font-mono text-[9px] text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/5 border border-cyan-200/50 dark:border-cyan-500/10 px-1.5 py-0.5 rounded-md filter shrink-0">
                                {item.timestamp}
                              </span>
                            </div>
                            
                            <p className="font-sans text-xs text-gray-750 dark:text-slate-300 leading-relaxed break-words whitespace-pre-wrap selection:bg-[#06b6d4]/30">
                              {item.manifesto}
                            </p>

                            <div className="flex items-center justify-end space-x-2 pt-1 border-t border-gray-200 dark:border-purple-950/10 opacity-70 group-hover:opacity-100 transition-opacity">
                              <button
                                type="button"
                                onClick={(e) => handleCopyText(item.id, `Name: ${item.name}\nEmail: ${item.email}\nManifesto: ${item.manifesto}`, e)}
                                className="font-mono text-[9px] text-gray-400 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 flex items-center space-x-1 cursor-pointer"
                              >
                                {copiedId === item.id ? <CheckCircle size={10} className="text-emerald-550 dark:text-emerald-400" /> : <Copy size={10} />}
                                <span>{copiedId === item.id ? 'COPIED!' : 'COPY DATA'}</span>
                              </button>
                              
                              <span className="text-gray-300 dark:text-purple-950/40 text-[9px] font-mono">|</span>

                              <button
                                type="button"
                                onClick={(e) => handleDeleteTransmission(item.id, e)}
                                className="font-mono text-[9px] text-[#ff007f]/50 hover:text-[#ff007f] flex items-center space-x-1 cursor-pointer"
                              >
                                <Trash2 size={10} />
                                <span>TERMINATE</span>
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-purple-950/20 flex items-center justify-between font-mono text-[9px] text-gray-400 dark:text-gray-500">
                    <span>SECURITY TOKEN: VALID</span>
                    <span className="animate-pulse text-[#06b6d4]">● SCANNING BEACON FREQ</span>
                  </div>
                </div>
              ) : (
                // STANDARD MANIFESTO SENDER FORM
                <form onSubmit={handleSubmit} className="space-y-8 relative z-20">
                  
                  {/* Form header information description */}
                  <div className="flex items-center justify-between border-b border-gray-200 dark:border-purple-950/20 pb-4">
                    <span className="text-[10px] font-mono tracking-widest text-[#a855f7] font-semibold uppercase">
                      TRANSMISSION UPLINK
                    </span>
                    <div className="flex items-center space-x-1 font-mono text-[10px] text-gray-400 dark:text-gray-500">
                      <Shield size={10} className="text-gray-400 dark:text-gray-500" />
                      <span>256-BIT ENCRYPTED</span>
                    </div>
                  </div>

                  {/* Field 1 (Identity) */}
                  <div className="space-y-2">
                    <label htmlFor="co-creator-identity" className="text-[10px] font-mono tracking-widest text-gray-500 dark:text-slate-400 font-bold block transition-colors duration-300">
                      01 // CONTACT NAME
                    </label>
                    <input
                      id="co-creator-identity"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="ENTER YOUR FULL IDENTITY"
                      className="w-full bg-transparent border-b border-gray-200 dark:border-[#2d1b46] py-3 text-sm font-sans tracking-wide text-gray-900 dark:text-white focus:outline-none transition-colors duration-300 placeholder-gray-400 dark:placeholder-gray-600 focus:border-[#a855f7] focus:ring-0 uppercase font-medium"
                      style={{
                        textShadow: focusedField === 'name' ? '0 0 8px rgba(168, 85, 247, 0.2)' : 'none'
                      }}
                      required
                    />
                  </div>

                  {/* Field 2 (Communication) */}
                  <div className="space-y-2">
                    <label htmlFor="co-creator-communication" className="text-[10px] font-mono tracking-widest text-gray-500 dark:text-slate-400 font-bold block transition-colors duration-300">
                      02 // EMAIL ACCOUNT
                    </label>
                    <input
                      id="co-creator-communication"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="secure_email@domain.com"
                      className="w-full bg-transparent border-b border-gray-200 dark:border-[#2d1b46] py-3 text-sm font-mono tracking-wide text-gray-950 dark:text-white focus:outline-none transition-colors duration-300 placeholder-gray-450 dark:placeholder-gray-600 focus:border-cyan-500 focus:ring-0"
                      style={{
                        textShadow: focusedField === 'email' ? '0 0 8px rgba(6, 182, 212, 0.2)' : 'none'
                      }}
                      required
                    />
                  </div>

                  {/* Field 3 (The Pitch) */}
                  <div className="space-y-2">
                    <label htmlFor="co-creator-manifesto" className="text-[10px] font-mono tracking-widest text-gray-500 dark:text-slate-400 font-bold block transition-colors duration-300 border-b border-transparent">
                      03 // SHARE YOUR THOUGHTS
                    </label>
                    
                    {/* Faint grid background container */}
                    <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-[#2d1b46] bg-gray-50/60 dark:bg-neutral-950/60 transition-all duration-300 focus-within:border-indigo-500/50">
                      <div 
                        className="absolute inset-0 opacity-[0.04] pointer-events-none"
                        style={{
                          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)',
                          backgroundSize: '16px 16px'
                        }}
                      />
                      <textarea
                        id="co-creator-manifesto"
                        value={manifesto}
                        onChange={(e) => setManifesto(e.target.value)}
                        onFocus={() => setFocusedField('manifesto')}
                        onBlur={() => setFocusedField(null)}
                        rows={4}
                        placeholder="Describe your vision, tech stack requirements, or disruptive ideas..."
                        className="w-full bg-transparent p-4 text-xs font-sans text-gray-900 dark:text-slate-200 placeholder-gray-450 dark:placeholder-gray-600 focus:outline-none transition-all duration-300 resize-none font-light leading-relaxed relative z-10"
                      />
                    </div>
                  </div>

                  {/* Error Banner (if validation fails) */}
                  {formError && (
                    <motion.div 
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 rounded-xl bg-red-950/30 border border-red-500/20 text-xs font-mono text-red-500 dark:text-red-400 flex items-center space-x-2.5"
                    >
                      <AlertCircle size={14} className="shrink-0 text-red-500" />
                      <span>{formError}</span>
                    </motion.div>
                  )}

                  {/* Submit Element */}
                  <button
                    type="submit"
                    className="w-full group relative flex items-center justify-between text-left p-1 border border-gray-200 dark:border-[#2d1b46] bg-gray-50 dark:bg-neutral-900 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:border-blue-500/30 shadow-lg"
                  >
                    {/* Glowing background gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-100/40 dark:from-[#110125] via-blue-100/30 dark:via-blue-950 to-purple-100/40 dark:to-[#0e0020] opacity-100 group-hover:from-blue-600 group-hover:via-[#a855f7] group-hover:to-cyan-600 group-hover:opacity-10 transition-all duration-500" />
                    
                    {/* Subtle hover ripple / accent line */}
                    <div className="absolute top-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-blue-500 via-[#ff007f] to-cyan-500 group-hover:w-full transition-all duration-500" />

                    <div className="relative z-10 flex items-center justify-between w-full h-14 px-6">
                      <span className="font-mono text-[11px] font-black tracking-widest text-[#5e503f] dark:text-[#e2e0e5] group-hover:text-blue-700 dark:group-hover:text-white transition-colors">
                        INITIALIZE TRANSMISSION
                      </span>
                      
                      {/* Telemetry Icon container with micro rotate transition */}
                      <div className="w-8 h-8 rounded-lg bg-white dark:bg-neutral-950/80 group-hover:bg-blue-600 text-slate-500 dark:text-slate-400 group-hover:text-white flex items-center justify-center border border-gray-200 dark:border-white/5 transition-all duration-500 group-hover:rotate-45">
                        <Crosshair size={13} className="animate-spin-slow" />
                      </div>
                    </div>
                  </button>

                </form>
              )}
            </div>
            
            {/* Ambient indicator lights */}
            <div className="absolute -bottom-4 right-10 flex space-x-1.5 opacity-60">
              <span className="w-1 h-1 bg-[#ff007f] rounded-full animate-ping" />
              <span className="w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{ animationDelay: '0.4s' }} />
              <span className="w-1 h-1 bg-[#a855f7] rounded-full animate-ping" style={{ animationDelay: '0.8s' }} />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

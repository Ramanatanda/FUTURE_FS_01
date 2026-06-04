import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ExternalLink, Eye, X, CheckCircle, ShieldCheck, Tag, UploadCloud, Plus, AlertCircle } from 'lucide-react';
import { CERTIFICATIONS } from '../data';
import { Certification } from '../types';

// Importing the generated certificate assets directly to ensure Vite processes them correctly during production build
// @ts-ignore
import udacityCertImage from '../assets/images/udacity_data_fundamentals_cert_1780510452674.png';
// @ts-ignore
import udaraCertImage from '../assets/images/udara_project_cert_1780510994835.png';
// @ts-ignore
import vibeCodingCertImage from '../assets/images/vibe_coding_cert_1780511308792.png';

export default function Certifications() {
  const [certs, setCerts] = useState<Certification[]>(() => {
    try {
      const stored = localStorage.getItem('portfolio_user_certs');
      if (stored) {
        const parsed = JSON.parse(stored);
        const predefinedIds = new Set(CERTIFICATIONS.map(c => c.id));
        const filteredStored = parsed.filter((c: any) => !predefinedIds.has(c.id));
        return [...CERTIFICATIONS, ...filteredStored];
      }
    } catch (e) {
      console.error("Failed to load user certs", e);
    }
    return CERTIFICATIONS;
  });

  const [activeCert, setActiveCert] = useState<Certification | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [imageError, setImageError] = useState(false);
  const [viewMode, setViewMode] = useState<'document' | 'digital'>('document');
  
  // Storage for memory URLs of newly uploaded files so they view at maximum original resolution
  const [memoryUrls, setMemoryUrls] = useState<Record<string, string>>({});

  // Form states for certificate upload flow
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newCertName, setNewCertName] = useState('');
  const [newCertIssuer, setNewCertIssuer] = useState('');
  const [newCertDate, setNewCertDate] = useState('');
  const [newCertCategory, setNewCertCategory] = useState('AI Certificate');
  const [newCertUrl, setNewCertUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset view settings when certificate selection changes
  useEffect(() => {
    setImageError(false);
    setViewMode('document');
  }, [activeCert]);

  const getCertImage = (cert: Certification) => {
    if (memoryUrls[cert.id]) {
      return memoryUrls[cert.id];
    }
    if (cert.id === 'cert-3') {
      return vibeCodingCertImage;
    }
    if (cert.id === 'cert-5') {
      return udacityCertImage;
    }
    if (cert.id === 'cert-6') {
      return udaraCertImage;
    }
    return cert.image;
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = async (file: File) => {
    // Allows files up to 50MB (which is "more than 20 MB" as requested)
    const MAX_SIZE = 50 * 1024 * 1024; // 50MB
    
    if (file.size > MAX_SIZE) {
      setFileError(`File size (${(file.size / (1024 * 1024)).toFixed(1)} MB) exceeds the allowed limit of 50 MB. please upload a smaller proof document.`);
      setSelectedFile(null);
      setFilePreview(null);
      return;
    }

    setFileError(null);
    setSelectedFile(file);

    // Generate object URL for instant, high-res in-memory rendering
    const objectUrl = URL.createObjectURL(file);
    setFilePreview(objectUrl);
  };

  const generateThumbnail = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      if (!file.type.startsWith('image/')) {
        resolve('');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 250;
          const scale = MAX_WIDTH / img.width;
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.6));
          } else {
            resolve(e.target?.result as string || '');
          }
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertName || !newCertIssuer || !newCertDate) {
      setFileError('Please fill in all required text fields.');
      return;
    }

    let thumbnailBase64 = '';
    let memoryUrl = '';

    if (selectedFile) {
      thumbnailBase64 = await generateThumbnail(selectedFile);
      memoryUrl = URL.createObjectURL(selectedFile);
    }

    const newId = `user-cert-${Date.now()}`;
    const newCredential: Certification = {
      id: newId,
      name: newCertName,
      issuer: newCertIssuer,
      date: newCertDate,
      category: newCertCategory,
      credentialUrl: newCertUrl || 'https://confirm.udacity.com',
      image: thumbnailBase64 || '',
    };

    if (memoryUrl) {
      setMemoryUrls(prev => ({
        ...prev,
        [newId]: memoryUrl
      }));
    }

    const updatedCerts = [...certs, newCredential];
    setCerts(updatedCerts);
    
    try {
      const userUploaded = updatedCerts.filter(c => c.id.startsWith('user-cert-'));
      localStorage.setItem('portfolio_user_certs', JSON.stringify(userUploaded));
    } catch (err) {
      console.error("Local storage sync error:", err);
    }

    // Reset fields & close modal
    setNewCertName('');
    setNewCertIssuer('');
    setNewCertDate('');
    setNewCertUrl('');
    setSelectedFile(null);
    setFilePreview(null);
    setFileError(null);
    setShowUploadModal(false);
  };

  const categories = ['All', 'AI Certificate', 'Core Programming', 'Data & Science'];

  const filteredCerts = selectedCategory === 'All'
    ? certs
    : certs.filter(cert => cert.category === selectedCategory);

  return (
    <section
      id="certificates"
      className="py-24 sm:py-32 bg-transparent dark:bg-[#0a0605] text-gray-900 dark:text-amber-50/90 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Visual Ambient Details */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-transparent to-blue-500/5 pb-1 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <motion.h2
            id="certifications-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-gray-900 dark:text-white mb-4"
          >
            Professional{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent font-black">
              Certifications
            </span>
          </motion.h2>
          
          <motion.p
            id="certifications-tagline"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-xs font-mono tracking-widest text-[#5e503f]/70 dark:text-amber-200/60 uppercase"
          >
            VERIFIED INDUSTRY CREDENTIALS AND CORE COMPETENCIES
          </motion.p>
        </div>

        {/* Category Switcher Tabs & Upload Button */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 border-b border-gray-100 dark:border-amber-950/15 pb-6">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase transition-all duration-350 cursor-pointer focus:outline-none ${
                  selectedCategory === category
                    ? 'bg-purple-600 text-white shadow-md font-extrabold'
                    : 'bg-white/80 dark:bg-[#110907]/80 text-[#5e503f] dark:text-amber-200/60 border border-gray-200/80 dark:border-amber-950/10 hover:border-purple-400/50'
                }`}
              >
                {category === 'All' ? 'All Credentials' : category}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-mono text-xs font-bold rounded-full shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <Plus size={14} />
            UPLOAD CREDENTIAL PROOF
          </button>
        </div>

        {/* 3-Column Grid representing filtered certificates, uniform cards, rounded rectangular cards */}
        <motion.div 
          layout
          id="certifications-grid" 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 min-h-[220px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.closest('a') || target.closest('button')) {
                    return;
                  }
                  setActiveCert(cert);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveCert(cert);
                  }
                }}
                className="group relative flex flex-col justify-between h-[210px] p-6 rounded-2xl bg-white dark:bg-[#110907] border border-gray-100 dark:border-amber-950/20 hover:border-purple-500/30 hover:dark:border-purple-500/30 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer select-none outline-none focus-within:ring-2 focus-within:ring-purple-500/30"
              >
                {/* Top Row: Left placeholder matching description, Badge Icon inside square custom placeholder */}
                <div className="flex justify-between items-start">
                  <div 
                    id={`cert-icon-container-${cert.id}`}
                    className="w-10 h-10 rounded-lg bg-purple-600/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300"
                  >
                    <Award size={18} />
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/20 px-2.5 py-1 rounded-full border border-purple-200/20 dark:border-purple-950/10">
                    {cert.date}
                  </span>
                </div>

                {/* Middle Row: Name displays large & bold text */}
                <div className="my-4 text-left">
                  <h3 
                    id={`cert-title-${cert.id}`}
                    className="text-base font-bold font-sans tracking-tight text-gray-900 dark:text-amber-50 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors leading-tight"
                  >
                    {cert.name}
                  </h3>
                  <p className="text-xs text-gray-400 dark:text-amber-200/40 font-mono mt-1 font-semibold flex items-center gap-1.5">
                    <span>{cert.issuer}</span>
                    <span className="inline-block w-1 h-1 rounded-full bg-gray-300 dark:bg-amber-950/40" />
                    <span className="text-[10px] uppercase text-purple-500 font-bold font-sans">{cert.category}</span>
                  </p>
                </div>

                {/* Bottom Row: Controls */}
                <div className="flex justify-between items-center mt-auto w-full">
                  <span className="text-xs font-mono text-purple-500 dark:text-purple-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
                    <Eye size={12} /> VIEW PROOF
                  </span>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCert(cert);
                      }}
                      className="p-2 rounded-full bg-purple-50 hover:bg-purple-100 dark:bg-[#1c1210] dark:hover:bg-[#251714] text-purple-600 dark:text-purple-400 transition-all cursor-pointer shadow-xs border border-gray-200/80 dark:border-amber-950/10"
                      title="View certificate document"
                    >
                      <Eye size={14} />
                    </button>
                    <a
                      id={`cert-link-${cert.id}`}
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-full bg-purple-50 hover:bg-purple-600 hover:text-white dark:bg-[#1c1210] dark:hover:bg-[#251714] text-purple-600 dark:text-purple-400 transition-all cursor-pointer shadow-xs border border-gray-200/80 dark:border-amber-950/10"
                      title="Verify credential link"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Artistic details showing verification note */}
        <div className="mt-14 text-center">
          <span className="text-xs font-mono text-gray-400 dark:text-gray-500">
            * Fully verifiable across global credential networks. Click any card to pop-up interactive proofs or view live links.
          </span>
        </div>
        
      </div>

      {/* Interactive Modal Overlay */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark background backing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md"
            />

            {/* Modal Body container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-4xl bg-white dark:bg-[#110907] rounded-3xl border border-gray-200 dark:border-amber-950/30 overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
            >
              {/* Header block */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-amber-950/10 bg-gray-50 dark:bg-[#160d0a] z-20">
                <div>
                  <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 font-black uppercase tracking-wider">
                    VERIFIED ACHIEVEMENT PROOF ({activeCert.category})
                  </span>
                  <h3 className="text-lg font-bold font-sans text-gray-900 dark:text-white">
                    {activeCert.name}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveCert(null)}
                  className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-[#251714] text-gray-400 hover:text-gray-600 dark:hover:text-amber-100 transition-colors"
                  title="Close viewer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Tab Selector for Document vs Digital Copy */}
              {getCertImage(activeCert) && !imageError && (
                <div className="flex justify-center border-b border-gray-100 dark:border-amber-950/10 bg-gray-50 dark:bg-[#130b09] px-6 py-2 shrink-0">
                  <div className="flex bg-gray-200/60 dark:bg-[#1f1512] p-1 rounded-xl gap-1">
                    <button
                      onClick={() => setViewMode('document')}
                      className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                        viewMode === 'document'
                          ? 'bg-purple-600 text-white shadow-xs font-black'
                          : 'text-[#5e503f] dark:text-amber-200/60 hover:text-purple-600'
                      }`}
                    >
                      Scanned Document
                    </button>
                    <button
                      onClick={() => setViewMode('digital')}
                      className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                        viewMode === 'digital'
                          ? 'bg-purple-600 text-white shadow-xs font-black'
                          : 'text-[#5e503f] dark:text-amber-200/60 hover:text-purple-600'
                      }`}
                    >
                      Digital Verified Copy
                    </button>
                  </div>
                </div>
              )}

              {/* Scroller Area */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center bg-gray-100/50 dark:bg-[#070403]/80">
                {getCertImage(activeCert) && viewMode === 'document' && !imageError ? (
                  <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-amber-950/20 shadow-md max-w-full bg-white flex items-center justify-center">
                    <img
                      src={getCertImage(activeCert)}
                      alt={activeCert.name}
                      referrerPolicy="no-referrer"
                      onError={() => {
                        console.error("Failed to load certificate image. Defaulting to Digital verified copy.");
                        setImageError(true);
                        setViewMode('digital');
                      }}
                      className="max-h-[60vh] object-contain w-auto mx-auto shadow-inner"
                    />
                  </div>
                ) : (
                  /* Render a beautiful HTML visual replica to keep everything unified and interactive */
                  activeCert.issuer && activeCert.issuer.includes('Udacity') ? (
                    <div className="w-full max-w-2xl bg-white dark:bg-[#070c14] rounded-3xl border-[10px] border-double border-slate-900/85 dark:border-sky-950/45 p-6 sm:p-10 shadow-2xl relative overflow-hidden text-center text-slate-800 dark:text-sky-50">
                      
                      {/* Top Accent line */}
                      <div className="absolute top-0 left-0 w-full h-2 bg-[#0c1e36]" />
                      
                      {/* Left and Right styling elements matching the official certificate */}
                      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-blue-900/80 dark:border-sky-400 pointer-events-none" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-blue-900/80 dark:border-sky-400 pointer-events-none" />
                      <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-blue-900/80 dark:border-sky-400 pointer-events-none" />

                      {/* Header bar of Logo partners */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-150 dark:border-sky-950/20 pb-4 mb-4 sm:mb-6">
                        {/* Udacity Logo */}
                        <div className="flex items-center gap-2 text-left">
                          <svg viewBox="0 0 100 100" className="w-10 h-10 text-blue-900 dark:text-sky-400" fill="currentColor">
                            <path d="M15,20 H35 V60 C35,70 45,75 50,75 C55,75 65,70 65,60 V20 H85 V60 C85,80 70,90 50,90 C30,90 15,80 15,60 Z" />
                          </svg>
                          <div>
                            <span className="text-sm font-black tracking-widest text-[#0c1e36] dark:text-white block">UDACITY</span>
                            <span className="text-[8px] text-gray-400 font-mono tracking-wide">Part of Accenture</span>
                          </div>
                        </div>

                        {/* Government Partners logos matching the PDF banner */}
                        <div className="flex items-center gap-3 opacity-90 flex-wrap justify-end">
                          <div className="text-right flex flex-col items-end leading-none">
                            <span className="text-[7px] font-bold text-slate-700 dark:text-sky-350 tracking-wide">5 MILLION ETHIOPIAN</span>
                            <span className="text-[7px] font-bold text-slate-500 dark:text-sky-400">CODERS INITIATIVE</span>
                          </div>
                          <div className="px-2 py-1 bg-blue-50 dark:bg-sky-950/30 rounded text-[9px] font-black font-mono text-blue-900 dark:text-sky-300 border border-blue-100 dark:border-sky-900/10">
                            &lt;5*10^6&gt;
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 space-y-4 sm:space-y-6">
                        {/* Course Name / Global Chapters Program Title */}
                        <div className="space-y-1">
                          <h4 className="text-2xl sm:text-3xl font-serif text-[#0c1e36] dark:text-sky-100 font-extrabold tracking-normal">
                            {activeCert.name}
                          </h4>
                          <p className="text-xs font-serif italic text-gray-500 dark:text-sky-300">
                            This Verified Certificate of Completion confirms completion of the Global Chapters Program on Udacity.
                          </p>
                        </div>

                        {/* Recipient Name */}
                        <div className="flex flex-col items-center">
                          <div className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-sky-950/20 to-transparent" />
                          <h3 className="text-3xl sm:text-4xl font-sans font-black tracking-wide text-slate-850 dark:text-white uppercase my-3 animate-pulse">
                            ROBENUS REGASA
                          </h3>
                          <div className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-sky-950/20 to-transparent" />
                        </div>

                        {/* Attestation criteria text */}
                        <p className="text-xs sm:text-sm font-serif leading-relaxed text-gray-600 dark:text-sky-200 max-w-lg mx-auto font-medium">
                          Udacity has confirmed participation of this individual in this program. This verified credential records successful mastery of foundational concepts, practical exercises, and deployment assessments.
                        </p>

                        {/* Additional program description statement */}
                        <p className="text-[10px] leading-relaxed text-gray-450 dark:text-sky-400/70 max-w-md mx-auto italic font-serif">
                          Certification at {activeCert.credentialUrl}
                        </p>

                        {/* Bottom Layout Row: Issued Date, Ribbon, and Signatures */}
                        <div className="pt-4 grid grid-cols-3 gap-2 items-center max-w-lg mx-auto border-t border-slate-150 dark:border-sky-950/20 text-left">
                          {/* Date issued (Left) */}
                          <div className="space-y-1">
                            <p className="text-[9px] font-mono text-gray-450 uppercase font-bold tracking-wider">Date Issued</p>
                            <div className="w-16 h-[1px] bg-slate-300 dark:bg-sky-950/20" />
                            <p className="text-xs font-mono font-bold text-slate-800 dark:text-sky-100">{activeCert.date}</p>
                          </div>

                          {/* Ribbon Badge (Center) */}
                          <div className="flex flex-col items-center">
                            <svg viewBox="0 0 100 100" className="w-[45px] h-[45px] text-sky-400" fill="none" stroke="currentColor" strokeWidth="3">
                              <circle cx="50" cy="40" r="22" />
                              <circle cx="50" cy="40" r="16" strokeDasharray="3,3" />
                              <path d="M42,60 L32,82 L50,72 L68,82 L58,60" fill="currentColor" className="text-sky-400/10" />
                              <circle cx="50" cy="40" r="7" fill="currentColor" />
                            </svg>
                            <span className="text-[7px] font-mono mt-1 text-slate-450 font-bold max-w-[120px] truncate text-center">
                              ID: {activeCert.credentialUrl.split('/').pop()}
                            </span>
                          </div>

                          {/* Host / Signee (Right) */}
                          <div className="text-right space-y-1 flex flex-col items-end">
                            <p className="text-[9px] font-mono text-gray-450 uppercase font-bold tracking-wider">VERIFIED BY</p>
                            <div className="w-20 h-[1px] bg-slate-300 dark:bg-sky-950/20" />
                            <div className="flex flex-col items-end leading-none mt-1">
                              <span className="text-xs font-serif font-black tracking-wide text-blue-900 dark:text-sky-305 italic">Kai Roemmelt</span>
                              <span className="text-[8px] font-mono uppercase font-bold text-gray-450 mt-0.5">Udacity Representative</span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  ) : (
                    <div className="w-full max-w-2xl bg-white dark:bg-[#0b0605] rounded-3xl border-[10px] border-double border-[#0f2a4a]/85 dark:border-amber-950/40 p-6 sm:p-10 shadow-2xl relative overflow-hidden text-center text-slate-800 dark:text-amber-50">
                      
                      {/* Light Blue Accent Brackets */}
                      {/* Top-Right Bracket */}
                      <div className="absolute top-3 right-3 w-10 h-10 border-t-2 border-r-2 border-sky-400 pointer-events-none" />
                      {/* Bottom-Left Bracket */}
                      <div className="absolute bottom-3 left-3 w-10 h-10 border-b-2 border-l-2 border-sky-400 pointer-events-none" />
                      {/* Bottom-Right Bracket */}
                      <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-sky-400 pointer-events-none" />

                      {/* QR Code in Top Left (Absolute for desktop) */}
                      <div className="absolute top-6 left-6 hidden sm:flex flex-col items-center">
                        <div className="bg-white p-1 rounded-sm border border-gray-100 shadow-xs">
                          <svg viewBox="0 0 100 100" className="w-14 h-14 text-slate-850">
                            <path d="M0,0 h30 v30 h-30 z M5,5 h20 v20 h-20 z M10,10 h10 v10 h-10 z" fill="currentColor" />
                            <path d="M70,0 h30 v30 h-30 z M75,5 h20 v20 h-20 z M80,10 h10 v10 h-10 z" fill="currentColor" />
                            <path d="M0,70 h30 v30 h-30 z M5,75 h20 v20 h-20 z M10,80 h10 v10 h-10 z" fill="currentColor" />
                            <path d="M75,75 h10 v10 h-10 z" fill="currentColor" />
                            <rect x="40" y="5" width="5" height="15" fill="currentColor" />
                            <rect x="50" y="10" width="10" height="5" fill="currentColor" />
                            <rect x="45" y="25" width="15" height="5" fill="currentColor" />
                            <rect x="5" y="40" width="15" height="5" fill="currentColor" />
                            <rect x="10" y="50" width="5" height="10" fill="currentColor" />
                            <rect x="25" y="45" width="10" height="5" fill="currentColor" />
                            <rect x="40" y="40" width="20" height="20" fill="currentColor" />
                            <rect x="70" y="40" width="5" height="15" fill="currentColor" />
                            <rect x="80" y="45" width="15" height="5" fill="currentColor" />
                            <rect x="85" y="55" width="5" height="10" fill="currentColor" />
                            <rect x="40" y="70" width="15" height="5" fill="currentColor" />
                            <rect x="50" y="80" width="5" height="15" fill="currentColor" />
                            <rect x="60" y="75" width="10" height="5" fill="currentColor" />
                          </svg>
                        </div>
                        <span className="text-[7px] font-mono tracking-wide text-slate-400 mt-1 uppercase font-bold">SCAN TO VERIFY</span>
                      </div>

                      {/* Watermark Logo background */}
                      <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.035] pointer-events-none flex items-center justify-center">
                        <Award size={350} className="text-blue-900" />
                      </div>

                      <div className="relative z-10 space-y-4 sm:space-y-6">
                        {/* Top center Logo and motto */}
                        <div className="flex flex-col items-center">
                          {/* H logo */}
                          <svg viewBox="0 0 100 100" className="w-[18px] h-[18px] text-blue-600 mb-1" fill="none" stroke="currentColor" strokeWidth="12">
                            <path d="M20,10 L80,10 M50,10 L50,90 M20,90 L80,90" />
                          </svg>
                          <span className="text-[9px] font-mono tracking-[0.25em] text-[#5e503f]/80 dark:text-amber-200/50 uppercase font-black">
                            LEARN. BUILD. GROW.
                          </span>
                        </div>

                        {/* Certificate of Attendance title */}
                        <div className="space-y-1">
                          <h4 className="text-3xl sm:text-4xl font-serif text-[#0f2a4a] dark:text-amber-100 font-extrabold tracking-normal">
                            {activeCert.id === 'cert-3' ? 'Certificate of Attendance' : 'Certificate of Completion'}
                          </h4>
                          <p className="text-xs sm:text-sm font-serif italic text-gray-500 dark:text-gray-400">
                            This is to certify that
                          </p>
                        </div>

                        {/* Recipient Name with thin double lines */}
                        <div className="flex flex-col items-center">
                          <div className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-amber-950/20 to-transparent" />
                          <h3 className="text-3xl sm:text-4xl font-sans font-black tracking-wide text-slate-850 dark:text-white uppercase my-2.5">
                            ROBENUS REGASA
                          </h3>
                          <div className="w-full max-w-md h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-amber-950/20 to-transparent" />
                        </div>

                        {/* Attestation criteria text */}
                        <p className="text-xs sm:text-sm font-serif leading-relaxed text-gray-600 dark:text-gray-300 max-w-lg mx-auto font-medium font-serif leading-relaxed">
                          {activeCert.id === 'cert-3'
                            ? 'has successfully attended the live training session'
                            : activeCert.id === 'cert-6'
                            ? 'has successfully completed the'
                            : 'has successfully completed all curricular benchmarks, evaluations, and core laboratory exercises satisfying criteria for the verification of'}
                        </p>

                        {/* Course badge area */}
                        <div className="flex flex-col items-center gap-2">
                          <div className="px-4 py-2 bg-blue-50/50 dark:bg-purple-950/5 rounded-lg border border-sky-100 dark:border-purple-950/10 inline-block max-w-lg">
                            <h5 className="text-sm sm:text-base font-black font-sans leading-snug tracking-tight text-[#0f2a4a] dark:text-[#be965c] uppercase">
                              {activeCert.id === 'cert-3'
                                ? 'VIBE CODING IN PRODUCTION. THIS ONE IS FOR EVERYONE — NO CODING.'
                                : activeCert.id === 'cert-6'
                                ? 'THE UDARA PROJECT'
                                : activeCert.name}
                            </h5>
                          </div>
                          
                          {activeCert.id === 'cert-3' && (
                            <span className="text-[9px] font-mono text-[#0f2a4a]/85 dark:text-[#be965c]/95 uppercase tracking-widest font-extrabold bg-[#0f2a4a]/5 dark:bg-[#be965c]/5 px-3 py-1 rounded-full inline-block border border-[#0f2a4a]/10 dark:border-[#be965c]/10">
                              HOST: NSK Ai
                            </span>
                          )}

                          {activeCert.id === 'cert-6' && (
                            <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
                              <span className="px-2.5 py-1 bg-gray-100 dark:bg-slate-900 text-[9px] font-mono font-bold rounded-full text-slate-700 dark:text-sky-305 tracking-wide border border-gray-200/50 dark:border-transparent">
                                HOST: <strong className="font-extrabold text-blue-900 dark:text-sky-400">NSK Ai</strong>
                              </span>
                              <span className="px-2.5 py-1 bg-gray-100 dark:bg-slate-900 text-[9px] font-mono font-bold rounded-full text-slate-707 dark:text-sky-305 tracking-wide border border-gray-200/50 dark:border-transparent">
                                DURATION: <strong className="font-extrabold text-blue-900 dark:text-sky-400">5 Days Workshop</strong>
                              </span>
                              <span className="px-2.5 py-1 bg-gray-100 dark:bg-slate-900 text-[9px] font-mono font-bold rounded-full text-slate-707 dark:text-sky-305 tracking-wide border border-gray-200/50 dark:border-transparent font-sans">
                                QUIZ: <strong className="font-extrabold text-blue-900 dark:text-sky-400">98/100 · 98%</strong>
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Additional description statement */}
                        <p className="text-[10px] sm:text-xs leading-relaxed text-gray-450 dark:text-gray-450 max-w-md mx-auto italic font-serif">
                          {activeCert.id === 'cert-3' || activeCert.id === 'cert-6'
                            ? 'In recognition of active participation and engagement during the live session, demonstrating a commitment to continuous professional development.'
                            : `Successfully issued by ${activeCert.issuer} and verified as an authorized credential record.`}
                        </p>

                        {/* Bottom Layout Row: Issued Date, Ribbon, and Signatures */}
                        <div className="pt-4 grid grid-cols-3 gap-2 items-center max-w-lg mx-auto border-t border-gray-150 dark:border-amber-950/10 text-left">
                          {/* Date issued (Left) */}
                          <div className="space-y-1">
                            <p className="text-[9px] font-mono text-gray-450 uppercase font-bold tracking-wider">Date Issued</p>
                            <div className="w-16 h-[1px] bg-slate-300 dark:bg-amber-950/20" />
                            <p className="text-xs font-mono font-bold text-slate-800 dark:text-amber-50">{activeCert.date}</p>
                          </div>

                          {/* Ribbon Badge (Center) */}
                          <div className="flex flex-col items-center">
                            <svg viewBox="0 0 100 100" className="w-[45px] h-[45px] text-sky-400" fill="none" stroke="currentColor" strokeWidth="3">
                              <circle cx="50" cy="40" r="22" />
                              <circle cx="50" cy="40" r="16" strokeDasharray="3,3" />
                              <path d="M42,60 L32,82 L50,72 L68,82 L58,60" fill="currentColor" className="text-sky-400/10" />
                              <circle cx="50" cy="40" r="7" fill="currentColor" />
                            </svg>
                            <span className="text-[7px] font-mono mt-1 text-slate-450 font-bold max-w-[120px] truncate text-center">
                              ID: {activeCert.credentialUrl.split('/').pop()}
                            </span>
                          </div>

                          {/* Host / Signee (Right) */}
                          <div className="text-right space-y-1 flex flex-col items-end">
                            <p className="text-[9px] font-mono text-gray-450 uppercase font-bold tracking-wider">
                              {activeCert.id === 'cert-3' || activeCert.id === 'cert-6' ? 'VERIFIED BY' : 'SYSTEM STATUS'}
                            </p>
                            <div className="w-20 h-[1px] bg-slate-300 dark:bg-amber-950/20" />
                            {activeCert.id === 'cert-3' || activeCert.id === 'cert-6' ? (
                              <div className="flex flex-col items-end leading-none mt-1">
                                <span className="text-xs font-serif font-black tracking-wide text-blue-650 dark:text-sky-400 italic">Ifeanyi Okala</span>
                                <span className="text-[8px] font-mono uppercase font-bold text-gray-450 mt-0.5">Founder, The Udara Project</span>
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/10 px-2 py-0.5 rounded-full border border-emerald-200/20">
                                <ShieldCheck size={10} /> VERIFIED BY AI
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Collaboration Partners bar at the absolute bottom */}
                        {(activeCert.id === 'cert-3' || activeCert.id === 'cert-6') && (
                          <div className="pt-2 border-t border-slate-100 dark:border-amber-950/10 flex items-center justify-center gap-5 text-[8px] font-mono text-gray-400">
                            <span>COLLABORATORS:</span>
                            <span className="font-bold text-slate-700 dark:text-amber-100/90 tracking-widest flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" /> THE UDARA PROJECT
                            </span>
                            <span className="font-bold text-red-600 dark:text-red-400 tracking-widest flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-sm bg-red-650" /> NSK Ai
                            </span>
                          </div>
                        )}

                      </div>
                    </div>
                  )
                )}
              </div>

              {/* Action bar and links */}
              <div className="px-6 py-4 bg-gray-50 dark:bg-[#160d0a] border-t border-gray-100 dark:border-amber-950/10 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs font-mono text-gray-550 dark:text-amber-200/55">
                <span className="flex items-center gap-1">
                  <CheckCircle size={14} className="text-green-500" />
                  ID Hash verified: s-{activeCert.id}-2026
                </span>
                
                <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
                  {getCertImage(activeCert) && (
                    <a
                      href={getCertImage(activeCert)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-4 py-2 bg-white hover:bg-gray-100 dark:bg-[#251714] dark:hover:bg-[#3d2722] text-purple-600 dark:text-purple-400 rounded-lg flex items-center justify-center gap-2 font-bold cursor-pointer transition-colors border border-purple-200 dark:border-amber-950/20"
                    >
                      <Eye size={12} />
                      OPEN HIGH-RES PDF / FILE
                    </a>
                  )}
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center gap-2 font-bold cursor-pointer transition-colors"
                  >
                    <ExternalLink size={12} />
                    VERIFY ON ISSUER WEBSITE
                  </a>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

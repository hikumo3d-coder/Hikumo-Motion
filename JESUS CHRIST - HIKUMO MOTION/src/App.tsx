/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft,
  Clock, 
  Mail, 
  Instagram, 
  Linkedin,
  Sun,
  Moon,
  Video,
  Grid as GridIcon,
  Check,
  Copy
} from 'lucide-react';
import { PROJECTS } from './data';
import { Project } from './types';

export default function App() {
  // State management
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  
  // Theme state: Bright vs Dark (Bright uses a soft luxury warm white-beige tint)
  const [isBright, setIsBright] = useState<boolean>(false);

  // Parallax translation states for mouse hover
  const [parallaxStates, setParallaxStates] = useState<{ [key: string]: { tx: number; ty: number } }>({});

  // State for stills parallax translation in detailed project view
  const [stillsParallax, setStillsParallax] = useState<{ [key: number]: { tx: number; ty: number } }>({});

  // Dynamic Cursor positioning states
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isCursorVisible, setIsCursorVisible] = useState(false);

  // Clock: Updates every second tracking Antananarivo, Madagascar EAT (GMT+3)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Indian/Antananarivo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat('en-US', options);
      setCurrentTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Tracking scroll to adapt header border and back-to-top buttons
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tracking mouse for custom cursor follower
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (!isCursorVisible) setIsCursorVisible(true);
    };

    const handleMouseLeaveWindow = () => {
      setIsCursorVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsCursorVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = target.closest('button, a, [role="button"], .cursor-pointer, input, select, textarea, .media-card');
      if (isClickable) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isCursorVisible]);

  // Smooth mouse move parallax for the main square grid items
  const handleMouseMoveParallax = (projectId: string, e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Smooth translation coordinates: moves texture opposite to cursor
    const tx = (x / rect.width - 0.5) * -16;
    const ty = (y / rect.height - 0.5) * -16;
    
    setParallaxStates(prev => ({
      ...prev,
      [projectId]: { tx, ty }
    }));
  };

  const handleMouseLeaveParallax = (projectId: string) => {
    setParallaxStates(prev => ({
      ...prev,
      [projectId]: { tx: 0, ty: 0 }
    }));
  };

  // Smooth mouse move parallax for the 6 photos in project detailed view
  const handleStillMouseMove = (index: number, e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Smooth translation coordinates: moves texture slightly opposite to cursor
    const tx = (x / rect.width - 0.5) * -12;
    const ty = (y / rect.height - 0.5) * -12;
    
    setStillsParallax(prev => ({
      ...prev,
      [index]: { tx, ty }
    }));
  };

  const handleStillMouseLeave = (index: number) => {
    setStillsParallax(prev => ({
      ...prev,
      [index]: { tx: 0, ty: 0 }
    }));
  };

  const copyEmailAddress = () => {
    navigator.clipboard.writeText('hikumo3d@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Scroll to top upon project selection to guarantee beautiful entrance
  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setIsPlayingVideo(false);
    setStillsParallax({});
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToIndex = () => {
    setSelectedProject(null);
    setIsPlayingVideo(false);
    setStillsParallax({});
    setTimeout(() => {
      const el = document.getElementById('work-index');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className={`min-h-screen font-sans flex flex-col antialiased transition-colors duration-700 relative overflow-x-hidden ${
      isBright 
        ? 'bg-[#f6f5f0] text-[#1a1915] light-mode-active' // Soft Warm White/Beige luxury tint with active selection styles
        : 'bg-[#050505] text-[#dfdfdf]' // True Minimal deep slate dark
    }`}>
      
      {/* 1. Header & Navigation */}
      <header 
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-500 ${
          isScrolled 
            ? isBright
              ? 'bg-[#f6f5f0]/75 backdrop-blur-xl py-4 border-b border-[#dfdfd5]/40'
              : 'bg-[#050505]/70 backdrop-blur-xl py-4 border-b border-white/[0.04]'
            : 'bg-transparent py-8 border-b border-transparent'
        }`}
      >
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex flex-col text-left">
            <button 
              onClick={handleBackToIndex}
              className="text-lg md:text-2xl font-extrabold tracking-tightest leading-none uppercase hover:opacity-75 transition-opacity cursor-pointer text-left"
            >
              HIKUMO
            </button>
            <span className={`text-[8px] uppercase mt-1 tracking-ultra-wide font-medium ${
              isBright ? 'text-[#87857c]' : 'text-[#666]'
            }`}>
              Freelance 3D Artist & Animator
            </span>
          </div>

          {/* Right Metrics / Quick Widgets */}
          <div className="flex items-center space-x-3 md:space-x-4 text-xs">
            
            {/* Status indicator: AVAILABLE FOR WORK */}
            <div className={`flex items-center space-x-2 font-mono text-[9px] sm:text-[10px] px-2.5 py-1.5 border rounded-sm transition-colors duration-500 leading-none ${
              isBright 
                ? 'bg-neutral-900/[0.02] border-[#e2e1d7] text-[#1a1915]' 
                : 'bg-white/[0.01] border-white/5 text-[#cccccc]'
            }`}>
              <span className="dot-pulse-slow flex-shrink-0" />
              <span className="tracking-widest uppercase font-medium">AVAILABLE</span>
            </div>

            {/* Live GMT+3 clock badge */}
            <div className={`flex items-center space-x-2 font-mono text-[10px] sm:text-[11px] px-3 py-1.5 border rounded-sm transition-colors duration-500 leading-none ${
              isBright 
                ? 'bg-neutral-900/[0.02] border-[#e2e1d7] text-[#1a1915]' 
                : 'bg-white/[0.01] border-white/5 text-[#cccccc]'
            }`}>
              <Clock size={11} className="text-[#0066ff]" />
              <span className="tracking-widest">{currentTime || '13:14:21'}</span>
              <span className="text-[8px] text-[#0066ff] font-bold">GMT+3</span>
            </div>

            {/* Premium Theme Switcher */}
            <button
              onClick={() => setIsBright(!isBright)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-sm border transition-all duration-300 font-mono text-[9px] tracking-widest uppercase cursor-pointer ${
                isBright 
                  ? 'border-[#e2e1d7] bg-white text-stone-800 hover:bg-stone-50' 
                  : 'border-white/10 bg-neutral-900/40 text-neutral-300 hover:bg-neutral-800/60'
              }`}
              title={isBright ? "Toggle Cosmic Dark Theme" : "Toggle Soft Ivory Theme"}
            >
              {isBright ? (
                <>
                  <Moon size={11} className="text-[#0066ff]" />
                  <span className="hidden sm:inline">DARK MODE</span>
                </>
              ) : (
                <>
                  <Sun size={11} className="text-[#0066ff]" />
                  <span className="hidden sm:inline">LIGHT MODE</span>
                </>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Main Layout Area */}
      {selectedProject ? (
        
        // ====================================================================
        // A. COHESIVE CYBER-MINIMALIST PROJECT VIEW
        // ====================================================================
        <main className="flex-grow pt-28 md:pt-36 pb-24 w-full flex flex-col animate-fade-in">
          
          {/* Back Header navigation */}
          <section className="px-6 md:px-12 mb-10 md:mb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-current opacity-100 pb-6 gap-6">
              
              {/* Back CTA Button */}
              <button 
                onClick={handleBackToIndex}
                className={`inline-flex items-center space-x-2 text-[10px] md:text-xs font-mono tracking-ultra-wide uppercase hover:opacity-70 transition-all cursor-pointer ${
                  isBright ? 'text-stone-900' : 'text-neutral-300'
                }`}
              >
                <ArrowLeft size={14} className="text-[#0066ff]" />
                <span>BACK TO PORTFOLIO</span>
              </button>

              <div className="text-right">
                <span className="font-mono text-[10px] tracking-widest text-[#0066ff] uppercase block">
                  {selectedProject.category.toUpperCase()} // INDEX_0{PROJECTS.indexOf(selectedProject) + 1}
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tightest leading-none uppercase mt-1">
                  {selectedProject.title}
                </h1>
              </div>

            </div>
          </section>

          {/* Project Specifications Block */}
          <section className="px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mb-12 md:mb-20">
            
            {/* Description brief in display columns */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <h2 className="text-[10px] tracking-ultra-wide text-[#0066ff] font-bold uppercase">
                EXECUTIVE SUMMARY
              </h2>
              <p className="text-base sm:text-lg leading-relaxed font-light opacity-90 max-w-2xl">
                {selectedProject.description}
              </p>
            </div>

            {/* Spec technical list */}
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-current/10 pt-6 lg:pt-0 lg:pl-10">
              <div className="grid grid-cols-2 gap-y-4 gap-x-6 font-mono text-[11px] text-left">
                <div>
                  <span className="opacity-50 block uppercase text-[9px] tracking-widest">CLIENT</span>
                  <span className="font-normal">{selectedProject.client}</span>
                </div>
                <div>
                  <span className="opacity-50 block uppercase text-[9px] tracking-widest">YEAR / PERIOD</span>
                  <span className="font-normal">{selectedProject.year}</span>
                </div>
                <div>
                  <span className="opacity-50 block uppercase text-[9px] tracking-widest">FILM ROLE</span>
                  <span className="font-normal">{selectedProject.role}</span>
                </div>
                <div>
                  <span className="opacity-50 block uppercase text-[9px] tracking-widest">ENGINE STACK</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {selectedProject.software.map(s => (
                      <span key={s} className="text-[9px] px-1.5 py-0.5 border border-current/20 rounded-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </section>

          {/* SECTION 1: 6 STILLS GRID (SQUARE ASPECT RATIO FORMAT) */}
          <section className="w-full mb-12 px-6 md:px-12">
            <div className="max-w-7xl mx-auto space-y-6">
              
              <div className="flex items-center justify-between border-b border-current/10 pb-4">
                <div className="flex items-center space-x-2 text-left">
                  <GridIcon size={14} className="text-[#0066ff]" />
                  <h3 className="font-mono text-[10px] tracking-ultra-wide uppercase">
                    SECTION 01 — CGI LOOK-DEV STILLS
                  </h3>
                </div>
                
                <span className="font-mono text-[9px] opacity-40">
                  REF: 6X_MULTI_SPEC
                </span>
              </div>

              {/* 6 Grid layout - Exact squares with detailed parallax elements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 bg-transparent p-[1px] rounded-sm">
                {selectedProject.stills.map((stillUrl, index) => {
                  const trans = stillsParallax[index] || { tx: 0, ty: 0 };
                  const labelNum = `0${index + 1}`;
                  return (
                    <div 
                      key={index} 
                      className="group relative aspect-square overflow-hidden bg-neutral-950 border border-current/10 rounded-sm cursor-pointer"
                      onMouseMove={(e) => handleStillMouseMove(index, e)}
                      onMouseLeave={() => handleStillMouseLeave(index)}
                    >
                      {/* Top left and right corner persistent badges (No file path, uses minimalist 01, STILL style) */}
                      <div className="absolute top-4 left-4 z-20 font-mono text-[10px] bg-black/85 px-1.5 py-0.5 border border-white/5 text-neutral-300 rounded-[2px]" style={{ cursor: 'none' }}>
                        [{labelNum}]
                      </div>

                      <div className="absolute top-4 right-4 z-20 font-mono text-[8px] tracking-widest bg-black/85 px-1.5 py-0.5 border border-white/5 text-[#0066ff] rounded-[2px] uppercase" style={{ cursor: 'none' }}>
                        STILL_0{index + 1}
                      </div>

                      {/* Parallax inner wrapper containing the image */}
                      <div 
                        className="absolute inset-0 w-full h-full transition-transform duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] scale-[1.12]"
                        style={{
                          transform: `scale(1.12) translate3d(${trans.tx * 1.2}px, ${trans.ty * 1.2}px, 0px)`
                        }}
                      >
                        <img 
                          src={stillUrl} 
                          alt={`${selectedProject.title} Still ${index + 1}`}
                          className="w-full h-full object-cover transition-all duration-750 grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Moving Graphical Interactive Crosshair Layer to make parallax pop (depth offset) */}
                      <div 
                        className="absolute inset-0 pointer-events-none z-15 flex items-center justify-center transition-transform duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] opacity-0 group-hover:opacity-100"
                        style={{
                          transform: `translate3d(${-trans.tx * 0.5}px, ${-trans.ty * 0.5}px, 0px)`
                        }}
                      >
                        {/* Elegant minimalist focus crosshair */}
                        <div className="relative w-8 h-8 flex items-center justify-center">
                          <div className="absolute w-full h-[1px] bg-[#0066ff]/45" />
                          <div className="absolute h-full w-[1px] bg-[#0066ff]/45" />
                          <div className="absolute w-2 h-2 border border-[#0066ff]/60 rounded-full bg-black/40" />
                        </div>
                        {/* Micro telemetry label */}
                        <span className="absolute bottom-4 left-4 font-mono text-[7px] text-[#0066ff] tracking-widest bg-black/85 px-1 border border-white/5 rounded-sm">
                          POS_X: {Math.round(trans.tx * 10)} / Y: {Math.round(trans.ty * 10)}
                        </span>
                      </div>

                      {/* Subtle elegant glass color tint overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-0 transition-opacity pointer-events-none z-10" />
                    </div>
                  );
                })}
              </div>

            </div>
          </section>

          {/* ELEGANT STRUCTURAL SEPARATING LINE AND SPACER */}
          <div className="w-full py-16 md:py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto border-t border-current/10" />
          </div>

          {/* SECTION 2: ANIMATION REEL (LARGE CINEMATIC aspect ratio 21:9 VIDEO PLAYER) */}
          <section className="w-full px-6 md:px-12">
            <div className="max-w-7xl mx-auto space-y-4">
              <div className="flex items-center space-x-2">
                <Video size={14} className="text-[#0066ff]" />
                <h3 className="font-mono text-[10px] tracking-ultra-wide uppercase">
                  SECTION 02 — CINEMATIC ANIMATION
                </h3>
              </div>
              
              {/* Massive 21:9 Cinematic Aspect Ratio container */}
              <div className="relative w-full aspect-[21/9] bg-neutral-950 overflow-hidden rounded-sm border border-current/10 shadow-2xl">
                {isPlayingVideo ? (
                  <iframe
                    src={`${selectedProject.videoUrl}?autoplay=1&muted=1&byline=0&portrait=0&title=0&color=0066ff`}
                    title="Vimeo Cinematic Experience"
                    className="absolute inset-0 w-full h-full border-0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div 
                    onClick={() => setIsPlayingVideo(true)}
                    className="absolute inset-0 w-full h-full flex flex-col items-center justify-center cursor-pointer group select-none overflow-hidden"
                  >
                    {/* Background thumbnail */}
                    <div className="absolute inset-0 w-full h-full transition-transform duration-1000 group-hover:scale-105">
                      <img 
                        src={selectedProject.thumbnail} 
                        alt="Play Video Background"
                        className="w-full h-full object-cover opacity-35 grayscale"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
                    </div>

                    {/* Central Play Badge */}
                    <div className="relative z-10 flex flex-col items-center space-y-4">
                      <div className="w-16 h-16 rounded-full border border-current/25 flex items-center justify-center bg-black/40 group-hover:scale-110 group-hover:border-[#0066ff] group-hover:bg-[#0066ff]/10 transition-all duration-300">
                        {/* Play Triangle Icon */}
                        <div className="w-0 h-0 border-t-6 border-t-transparent border-b-6 border-b-transparent border-l-10 border-l-[#0066ff] ml-1.5" />
                      </div>
                      
                      <div className="flex flex-col items-center space-y-1">
                        <span className="font-mono text-[10px] tracking-ultra-wide text-white font-bold uppercase">
                          UNMUTE &amp; PLAY MOTION REEL
                        </span>
                        <span className="font-mono text-[8px] tracking-widest text-[#0066ff] uppercase opacity-75">
                          Blender Cycles Rendering // 60 FPS
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Call to action at bottom */}
          <section className="px-6 md:px-12 mt-24 md:mt-32 text-center pb-6">
            <button 
              onClick={handleBackToIndex}
              className="group inline-flex flex-col items-center justify-center space-y-2 cursor-pointer focus:outline-none"
            >
              <span className="font-mono text-[9px] tracking-widest uppercase opacity-40 group-hover:opacity-100 transition-opacity">
                CORES IN SYNC // PORTFOLIO COOLDOWN
              </span>
              <div className="flex items-center space-x-3 text-sm font-semibold tracking-widest uppercase">
                <span className="transition-transform duration-300 group-hover:-translate-x-1.5 text-[#0066ff]">←</span>
                <span className="border-b border-transparent group-hover:border-current pb-0.5 transition-all">RETURN TO INDEX</span>
              </div>
            </button>
          </section>

        </main>
      ) : (

        // ====================================================================
        // B. MINIMALIST INDEX & GRID VIEW
        // ====================================================================
        <main className="flex-grow pt-32 pb-24 w-full flex flex-col space-y-20 md:space-y-28">
          
          {/* Main Hero Statement */}
          <section id="hero" className="pt-8 md:pt-16 pb-4 px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              
              {/* Left Column: Premium Expanded Brand Title */}
              <div className="lg:col-span-7 flex flex-col">
                
                {/* Live indicators */}
                <div className="text-[9px] md:text-[10px] uppercase tracking-ultra-wide font-extrabold mb-4 flex items-center space-x-2.5 text-[#0066ff]">
                  <span className="relative flex h-1.5 w-1.5 mr-1 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0066ff] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#0066ff]"></span>
                  </span>
                  <span className="pl-1">Independent 3D / CGI &amp; Digital Production</span>
                </div>

                <h1 className="relative text-[13vw] sm:text-[10vw] md:text-[8vw] font-extrabold tracking-tightest leading-[0.8] uppercase text-left group select-none flex flex-col justify-start cursor-default">
                  {/* Line 1 with smooth slide out text elements */}
                  <div className="flex items-baseline transition-all duration-500 ease-out text-[#0066ff]">
                     <span className={isBright ? "text-stone-900" : "text-white"}>HIKU</span>
                     <span 
                       className="inline-block overflow-hidden group-hover:overflow-visible transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] max-w-0 opacity-0 group-hover:max-w-[20vw] group-hover:opacity-100 group-hover:duration-[850ms] group-hover:ease-[cubic-bezier(0.16,1,0.3,1)] font-extrabold whitespace-nowrap pl-0 pr-4 pb-1 title-glass-fluid"
                     >
                       MO
                     </span>
                  </div>

                  {/* Line 2 */}
                  <div className="flex items-baseline transition-all duration-500 ease-out text-[#0066ff]">
                     <span className={isBright ? "text-stone-900" : "text-white"}>MO</span>
                     <span 
                       className="inline-block overflow-hidden group-hover:overflow-visible transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] max-w-0 opacity-0 group-hover:max-w-[40vw] group-hover:opacity-100 group-hover:duration-[850ms] group-hover:ease-[cubic-bezier(0.16,1,0.3,1)] font-extrabold whitespace-nowrap pl-0 pr-6 title-glass-fluid"
                     >
                       TION
                     </span>
                  </div>
                </h1>
              </div>

              {/* Right Column: Bio brief */}
              <div className="lg:col-span-5 space-y-4 pb-2 text-left">
                <p className="text-xs md:text-sm font-medium tracking-wider uppercase opacity-80">
                  Freelance 3D Artist &amp; Animator
                </p>
                <p className={`text-xs sm:text-sm leading-relaxed font-light ${
                  isBright ? 'text-stone-600' : 'text-neutral-400'
                }`}>
                  Synthesizing physical light waves, mechanical gear motion, and modular design. Based in <span className={`cursor-pointer italic transition-colors duration-300 ${isBright ? 'text-stone-900 hover:text-[#0066ff]' : 'text-white hover:text-[#0066ff]'}`}>Antananarivo, Madagascar</span>.
                </p>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a 
                    href="https://www.instagram.com/hikumo.mov/"
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center space-x-2 text-[9px] tracking-widest uppercase border px-4 py-2 rounded-sm transition-all duration-300 ${
                      isBright 
                        ? 'border-stone-300 text-stone-700 bg-stone-100/50 hover:bg-stone-100 hover:text-black' 
                        : 'border-white/10 text-neutral-300 bg-neutral-900/10 hover:bg-neutral-900/50 hover:text-white'
                    }`}
                  >
                    <Instagram size={11} className="text-[#0066ff]" />
                    <span>@HIKUMO.MOV</span>
                  </a>
                  <a 
                    href="https://www.behance.net/hikumo"
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center space-x-2 text-[9px] tracking-widest uppercase border px-4 py-2 rounded-sm transition-all duration-300 ${
                      isBright 
                        ? 'border-stone-300 text-stone-700 bg-stone-100/50 hover:bg-stone-100 hover:text-black' 
                        : 'border-white/10 text-neutral-300 bg-neutral-900/10 hover:bg-neutral-900/50 hover:text-white'
                    }`}
                  >
                    <span className="text-[#0066ff] font-extrabold text-[10px]">Bē</span>
                    <span>BEHANCE</span>
                  </a>
                </div>
              </div>

            </div>
          </section>

          {/* 6. Pure, Clean Portfolio Index Grid */}
          <section id="work-index" className="w-full space-y-4 scroll-mt-24">
            
            {/* Grid title */}
            <div className="px-6 md:px-12 flex items-end justify-between border-b border-current/10 pb-4">
              <div className="text-left font-sans">
                <span className="font-mono text-[9px] tracking-widest opacity-50 block uppercase text-[#0066ff]">INDEXED WORKS</span>
                <h2 className="text-xl md:text-3xl tracking-tightest font-extrabold uppercase mt-1">PROJECTS</h2>
              </div>
              <span className="font-mono text-[10px] tracking-widest text-[#0066ff] uppercase">INDEX // 04_PROJECTS</span>
            </div>

            {/* Edge-to-Edge Minimal Squares Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-[1px] bg-current/10 border-y border-current/10">
              {PROJECTS.map((project, idx) => {
                const translation = parallaxStates[project.id] || { tx: 0, ty: 0 };
                
                return (
                  <div 
                    key={project.id}
                    className="aspect-square relative overflow-hidden group cursor-pointer bg-neutral-950"
                    onClick={() => handleSelectProject(project)}
                    onMouseMove={(e) => handleMouseMoveParallax(project.id, e)}
                    onMouseLeave={() => handleMouseLeaveParallax(project.id)}
                  >
                    {/* Micro index label (No software, no code references shown, kept ultra clean) */}
                    <div className="absolute top-6 left-6 z-25 font-mono text-[9px] tracking-widest text-[#0066ff] bg-black/80 px-2 py-0.5 border border-white/5 rounded-sm">
                      [0{idx + 1}]
                    </div>

                    {/* Highly Swappable filename stamp for the student to instantly see how to map assets */}
                    <div className="absolute top-6 right-6 z-25 font-mono text-[8px] tracking-widest text-neutral-400 bg-black/80 px-2 py-0.5 border border-white/5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      {project.genericThumbnail}
                    </div>

                    {/* Smooth friction parallax image container */}
                    <div 
                      className="absolute inset-0 w-full h-full transition-transform duration-[850ms] cubic-bezier(0.16, 1, 0.3, 1) scale-105"
                      style={{
                        transform: `scale(1.06) translate3d(${translation.tx}px, ${translation.ty}px, 0px)`
                      }}
                    >
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale-[20%] brightness-90 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                      />
                    </div>

                    {/* ABSOLUTE PURE MINIMAL OVERLAY FADE STYLING ON HOVER */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/95 via-black/80 to-[#0066ff]/45 opacity-0 group-hover:opacity-100 transition-all duration-[650ms] ease-out flex flex-col justify-center items-center p-8 z-20">
                      
                      {/* Slow glowing category indicator */}
                      <span className="font-mono text-[10px] tracking-widest text-[#0066ff] uppercase mb-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] delay-75">
                        {project.category} / 3D
                      </span>

                      {/* Display title name appearing slowly */}
                      <h3 className="text-3xl md:text-5xl font-extrabold tracking-tightest leading-none text-white text-center translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] delay-150">
                        {project.title}
                      </h3>

                      {/* CTA label indicating project click */}
                      <span className="font-mono text-[9px] tracking-ultra-wide text-white/55 uppercase mt-6 border border-white/15 px-4 py-2 hover:bg-white/10 hover:text-white transition-all duration-300 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] delay-200">
                        ENTER PROJECT SPEC
                      </span>

                    </div>

                    {/* Solid static linear shade at base for general ambient depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-95 group-hover:opacity-0 transition-opacity z-10 pointer-events-none" />

                  </div>
                );
              })}
            </div>
          </section>

          {/* 7. About/Creative Director Profile Layout */}
          <section id="about" className="py-20 border-t border-current/10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start px-6 md:px-12">
            <div className="lg:col-span-4 text-left">
              <span className="text-[10px] uppercase tracking-ultra-wide text-[#0066ff] font-bold block mb-1">PROFILE</span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tightest uppercase font-sans">ABOUT</h2>
            </div>
            
            <div className="lg:col-span-7 lg:col-start-6 space-y-6 text-left opacity-90 font-light">
              <p className={`text-sm md:text-base leading-relaxed max-w-xl ${isBright ? 'text-[#3c3b37]' : 'text-[#c8c8c8]'}`}>
                Hikumo is a freelance 3D artist and animator based in <span className={`italic cursor-pointer transition-colors duration-300 ${isBright ? 'text-stone-900 hover:text-[#0066ff]' : 'text-white hover:text-[#0066ff]'}`}>Antananarivo, Madagascar</span>, working across product animation, motion design, and visual production.
              </p>
              <p className={`text-sm md:text-base leading-relaxed max-w-xl ${isBright ? 'text-[#3c3b37]' : 'text-[#c8c8c8]'}`}>
                Main tools include <span className={`cursor-pointer transition-colors duration-300 ${isBright ? 'text-stone-900 hover:text-[#0066ff]' : 'text-white hover:text-[#0066ff]'}`}>Blender</span> and <span className={`cursor-pointer transition-colors duration-300 ${isBright ? 'text-stone-900 hover:text-[#0066ff]' : 'text-white hover:text-[#0066ff]'}`}>After Effects</span>, along with <span className={`cursor-pointer transition-colors duration-300 ${isBright ? 'text-stone-900 hover:text-[#0066ff]' : 'text-white hover:text-[#0066ff]'}`}>Cycles</span> and <span className={`cursor-pointer transition-colors duration-300 ${isBright ? 'text-stone-900 hover:text-[#0066ff]' : 'text-white hover:text-[#0066ff]'}`}>Octane</span>.
              </p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                {['Blender', 'Cycles', 'After Effects', 'Octane'].map((tool) => (
                  <span 
                    key={tool} 
                    className="font-mono text-[9px] uppercase tracking-wider border border-current/15 px-3 py-1.5 rounded-sm hover:border-[#0066ff] hover:text-[#0066ff] transition-all duration-300 cursor-pointer"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </section>

        </main>
      )}

      {/* 4. Footer: Links & Brand Signature */}
      <footer className={`border-t py-12 px-6 md:px-12 mt-auto ${
        isBright ? 'border-[#dfdfd5] bg-[#ebeae4]' : 'border-white/5 bg-[#030303]'
      }`}>
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] text-neutral-500">
          
          {/* Logo on Left */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className={`font-extrabold tracking-tightest leading-none uppercase text-base ${
              isBright ? 'text-stone-900' : 'text-white'
            }`}>
              HIKUMO MOTION
            </span>
            <span className="mt-2 text-[10px] tracking-wider font-mono opacity-65 font-medium">© Hikumo Motion</span>
          </div>

          {/* Social Links in Center */}
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 font-mono font-medium">
            <button 
              onClick={copyEmailAddress}
              className={`inline-flex items-center space-x-1.5 focus:outline-none text-[10px] uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                isBright ? 'text-stone-500 hover:text-[#0066ff]' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Mail size={12} className="text-[#0066ff]" />
              <span>{copiedEmail ? "COPIED" : "EMAIL"}</span>
            </button>
            <a 
              href="https://www.instagram.com/hikumo.mov/" 
              target="_blank" 
              rel="noreferrer" 
              className={`inline-flex items-center space-x-1.5 text-[10px] uppercase tracking-widest transition-all duration-300 ${
                isBright ? 'text-stone-500 hover:text-[#0066ff]' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Instagram size={12} className="text-[#0066ff]" />
              <span>INSTAGRAM</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/hikumo-motion" 
              target="_blank" 
              rel="noreferrer" 
              className={`inline-flex items-center space-x-1.5 text-[10px] uppercase tracking-widest transition-all duration-300 ${
                isBright ? 'text-stone-500 hover:text-[#0066ff]' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Linkedin size={12} className="text-[#0066ff]" />
              <span>LINKEDIN</span>
            </a>
            <a 
              href="https://www.behance.net/hikumo" 
              target="_blank" 
              rel="noreferrer" 
              className={`inline-flex items-center space-x-1.5 text-[10px] uppercase tracking-widest transition-all duration-300 ${
                isBright ? 'text-stone-500 hover:text-[#0066ff]' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <span className="text-[#0066ff] font-extrabold text-[11px] leading-none">Bē</span>
              <span>BEHANCE</span>
            </a>
          </div>

          {/* Location on Right */}
          <div className="text-[10px] uppercase tracking-wider text-center md:text-right font-mono font-medium">
            <p className={`cursor-pointer transition-colors duration-300 ${isBright ? 'text-stone-500 hover:text-stone-900' : 'text-neutral-400 hover:text-white'}`}>
              BASED IN ANTANANARIVO, MADAGASCAR
            </p>
          </div>

        </div>
      </footer>

      {/* Premium Custom Elegant Cursor Follower */}
      <div 
        className={`hidden md:block fixed pointer-events-none z-50 transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 ${
          isCursorVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
        }}
      >
        {/* Mature Central Core Dot (No outer ring outline, as requested!) */}
        <div className={`w-2 h-2 rounded-full transition-all duration-300 ease-out absolute -translate-x-1/2 -translate-y-1/2 ${
          isHovered
            ? 'bg-[#0066ff] scale-150 shadow-[0_0_12px_rgba(0,102,255,0.8)]' 
            : 'bg-[#0066ff]/95 shadow-[0_0_6px_rgba(0,102,255,0.4)]'
        }`} />
      </div>

    </div>
  );
}

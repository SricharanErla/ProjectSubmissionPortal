/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import ProjectForm from './components/ProjectForm';
import ProjectList from './components/ProjectList';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Zap, Activity, Cpu, Shield, Rocket, Target, Globe } from 'lucide-react';
import { getProjects, Project } from './services/api';

export default function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [recentProject, setRecentProject] = useState<Project | null>(null);

  const handleProjectSaved = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  useEffect(() => {
    const fetchLatest = async () => {
      try {
        const projects = await getProjects();
        if (projects.length > 0) {
          setRecentProject(projects[0]); // Assuming first is latest
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchLatest();
  }, [refreshTrigger]);

  return (
    <div className="min-h-screen bg-cyber-black overflow-x-hidden selection:bg-neon-cyan selection:text-black">
      {/* Immersive Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(0,243,255,0.05),transparent_70%)]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="scanline" />
      </div>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-cyber-black/60 backdrop-blur-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 group cursor-pointer"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-neon-cyan/20 blur-lg rounded-full group-hover:bg-neon-cyan/40 transition-all" />
              <div className="relative w-11 h-11 bg-black border border-white/10 rounded-xl flex items-center justify-center group-hover:border-neon-cyan/50 transition-all">
                <Rocket className="w-6 h-6 text-neon-cyan group-hover:rotate-12 transition-transform" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-black tracking-tighter text-xl text-white leading-none">
                MISSION<span className="text-neon-cyan">CONTROL</span>
              </span>
              <span className="text-[8px] font-mono text-white/30 uppercase tracking-[0.3em]">Neural Uplink v4.2</span>
            </div>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10">
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_8px_rgba(57,255,20,0.5)]" />
              <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">Uplink Stable</span>
            </div>
            <div className="flex items-center gap-6">
              <Globe className="w-5 h-5 text-white/20 hover:text-neon-cyan cursor-pointer transition-colors" />
              <Shield className="w-5 h-5 text-white/20 hover:text-neon-purple cursor-pointer transition-colors" />
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple p-[1px]">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <span className="text-[10px] font-black text-white">SY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-48 pb-24 px-6 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-black tracking-[0.2em] uppercase mb-8">
                <Target className="w-3 h-3 text-neon-cyan" />
                Current Objective: Global Deployment
              </div>
              <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white mb-8 leading-[0.85]">
                LAUNCH <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">PROJECTS</span>
              </h1>
              <p className="text-lg text-white/40 font-mono max-w-lg leading-relaxed mb-12">
                // System ready for data transmission. 
                Initiate the sequence to register your project in the global neural cluster.
              </p>
              
              <div className="flex flex-wrap gap-6 items-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('mission-uplink')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-black uppercase tracking-wider sm:tracking-widest text-[10px] sm:text-xs rounded-xl hover:bg-neon-cyan transition-colors"
                >
                  START MISSION
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('mission-log')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-white/5 text-white/60 font-black uppercase tracking-wider sm:tracking-widest text-[10px] sm:text-xs rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                >
                  VIEW LOGS
                </motion.button>
              </div>
              
              {/* Recently Added Highlight */}
              <AnimatePresence mode="wait">
                {recentProject && (
                  <motion.div
                    key={recentProject.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="group relative p-6 bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden max-w-sm"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-neon-cyan" />
                    <div className="text-[9px] font-black text-neon-cyan uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                      <Activity className="w-3 h-3" />
                      Latest Sync
                    </div>
                    <div className="text-white font-black text-xl mb-1 truncate">
                      {projectTitle(recentProject)}
                    </div>
                    <div className="text-white/30 text-[10px] font-mono uppercase tracking-widest">
                      Node: {recentProject.backendId}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="hidden lg:block relative"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 blur-[100px] animate-pulse" />
                <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_30s_linear_infinite]" />
                <div className="absolute inset-10 border border-white/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-neon-cyan blur-2xl opacity-20 animate-pulse" />
                    <Cpu className="w-32 h-32 text-white opacity-80" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>
      
      <main className="max-w-4xl mx-auto px-6 pb-40 space-y-32">
        {/* Form Section */}
        <section id="mission-uplink" className="relative">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-neon-cyan/20 hidden lg:block" />
          <ProjectForm onProjectSaved={handleProjectSaved} />
        </section>

        {/* List Section */}
        <section id="mission-log" className="relative">
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-neon-cyan/20 to-neon-purple/20 hidden lg:block" />
          <ProjectList refreshTrigger={refreshTrigger} />
        </section>
      </main>
      
      <footer className="py-24 border-t border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex items-center gap-4 opacity-40 hover:opacity-100 transition-all group">
            <Rocket className="w-6 h-6 text-neon-cyan group-hover:translate-y-[-2px] transition-transform" />
            <div className="flex flex-col">
              <span className="text-xs font-black tracking-[0.2em] uppercase text-white">Mission Control</span>
              <span className="text-[8px] font-mono text-white/50 uppercase tracking-[0.4em]">Protocol Established 2026</span>
            </div>
          </div>
          
          <div className="flex gap-8">
            {['Status', 'Registry', 'Security', 'Uplink'].map((item) => (
              <a key={item} href="#" className="text-[10px] font-black text-white/20 hover:text-neon-cyan uppercase tracking-[0.3em] transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="flex gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[0_0_8px_rgba(0,243,255,0.5)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-neon-purple shadow-[0_0_8px_rgba(188,19,254,0.5)]" />
            <div className="w-1.5 h-1.5 rounded-full bg-neon-green shadow-[0_0_8px_rgba(57,255,20,0.5)]" />
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .scanline {
          width: 100%;
          height: 100px;
          z-index: 100;
          background: linear-gradient(0deg, rgba(0, 0, 0, 0) 0%, rgba(0, 243, 255, 0.02) 50%, rgba(0, 0, 0, 0) 100%);
          opacity: 0.1;
          position: fixed;
          bottom: 100%;
          animation: scanline 10s linear infinite;
        }
        @keyframes scanline {
          0% { bottom: 100%; }
          100% { bottom: -100px; }
        }
      `}</style>
    </div>
  );
}

function projectTitle(project: Project) {
  return (project.projectName || project.name).toUpperCase();
}


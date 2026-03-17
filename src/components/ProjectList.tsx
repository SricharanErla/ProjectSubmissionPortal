import React, { useEffect, useState } from 'react';
import { getProjects, Project, deleteProject } from '../services/api';
import { 
  Database, 
  RefreshCw, 
  Loader2, 
  Activity, 
  Trash2, 
  AlertTriangle, 
  Terminal,
  Cpu,
  Zap,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ProjectList({ refreshTrigger }: { refreshTrigger: number }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await getProjects();
      setProjects(data);
      setError(null);
    } catch (err) {
      setError('// ERROR: REGISTRY_SYNC_FAILED');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [refreshTrigger]);

  const handleDelete = async () => {
    if (deleteId === null) return;
    
    setDeleting(true);
    try {
      await deleteProject(deleteId);
      setDeleteId(null);
      fetchProjects();
    } catch (err) {
      setError('// ERROR: DELETION_FAILED');
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  if (loading && projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-24 text-neon-cyan/50">
        <Loader2 className="w-12 h-12 animate-spin mb-6 text-neon-cyan" />
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] animate-pulse">Synchronizing Global Registry...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Confirmation Modal */}
      <AnimatePresence>
        {deleteId !== null && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setDeleteId(null)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-cyber-gray border border-neon-purple/50 p-8 rounded-2xl neon-purple-glow"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-neon-purple/10 rounded-lg flex items-center justify-center border border-neon-purple/30">
                  <ShieldAlert className="w-6 h-6 text-neon-purple" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white tracking-tighter uppercase">Confirm Purge</h3>
                  <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest">Protocol: DELETE_ENTRY_001</p>
                </div>
              </div>
              
              <p className="text-sm text-white/60 font-mono mb-8 leading-relaxed">
                Are you sure you want to permanently delete this project from the neural registry? This action cannot be undone.
              </p>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setDeleteId(null)}
                  className="flex-1 py-4 px-4 bg-white/5 hover:bg-white/10 text-white/60 font-black uppercase tracking-widest text-[10px] transition-all border border-white/10 rounded-lg"
                >
                  Abort
                </button>
                <button 
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex-1 py-4 px-4 bg-neon-purple hover:bg-white text-black font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 rounded-lg"
                >
                  {deleting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Trash2 className="w-3 h-3" />}
                  Execute
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        <div className="p-4 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
          <div className="text-[8px] sm:text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-2">Total Nodes</div>
          <div className="text-xl sm:text-2xl font-black text-white tracking-tighter">{projects.length}</div>
        </div>
        <div className="p-4 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
          <div className="text-[8px] sm:text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-2">System Health</div>
          <div className="text-xl sm:text-2xl font-black text-neon-green tracking-tighter">98.4%</div>
        </div>
        <div className="p-4 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
          <div className="text-[8px] sm:text-[9px] font-black text-white/30 uppercase tracking-[0.3em] mb-2">Uplink Speed</div>
          <div className="text-xl sm:text-2xl font-black text-neon-cyan tracking-tighter">2.4 GB/s</div>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-white/5 pb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-14 sm:h-14 bg-neon-cyan/5 rounded-xl flex items-center justify-center border border-neon-cyan/20 shrink-0">
            <Terminal className="w-5 h-5 sm:w-7 sm:h-7 text-neon-cyan" />
          </div>
          <div>
            <h3 className="text-lg sm:text-2xl font-black text-white tracking-tighter uppercase">Mission Log</h3>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              <p className="text-[8px] sm:text-[10px] text-white/30 font-mono uppercase tracking-widest">
                {projects.length} Active Deployments
              </p>
            </div>
          </div>
        </div>
        <motion.button 
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.5 }}
          onClick={fetchProjects}
          className="p-3 sm:p-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all active:scale-90 group"
          title="Refresh Registry"
        >
          <RefreshCw className={`w-4 h-4 sm:w-5 sm:h-5 text-white/40 group-hover:text-neon-cyan transition-colors ${loading ? 'animate-spin text-neon-cyan' : ''}`} />
        </motion.button>
      </div>

      {error && (
        <div className="p-4 bg-rose-500/10 text-rose-500 rounded-xl border border-rose-500/30 mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest">
          <Activity className="w-4 h-4 animate-pulse" />
          {error}
        </div>
      )}

      {projects.length === 0 ? (
        <div className="p-24 text-center bg-white/[0.02] rounded-2xl border border-dashed border-white/10">
          <Cpu className="w-12 h-12 text-white/5 mx-auto mb-4" />
          <p className="text-white/20 font-mono text-[10px] uppercase tracking-[0.3em]">No data packets detected in the current cluster.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="group p-5 sm:p-8 bg-cyber-gray/40 backdrop-blur-xl border border-white/5 hover:border-neon-cyan/40 transition-all rounded-2xl relative overflow-hidden"
              >
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-neon-cyan/20 transition-all duration-700" />
                <div className="absolute bottom-0 left-0 w-1 h-full bg-neon-cyan/0 group-hover:bg-neon-cyan transition-all duration-500 shadow-[0_0_15px_rgba(0,243,255,0.5)]" />
                
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 sm:gap-8 relative z-10">
                  <div className="space-y-6 flex-grow">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_rgba(0,243,255,0.5)] shrink-0" />
                          <h4 className="text-xl sm:text-2xl font-black text-white group-hover:text-neon-cyan transition-colors tracking-tighter uppercase break-words">
                            {project.projectName || project.name}
                          </h4>
                        </div>
                        <div className="self-start sm:self-auto px-3 py-1 rounded-full bg-neon-green/10 border border-neon-green/20 text-[8px] font-black text-neon-green uppercase tracking-[0.2em] flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-neon-green animate-pulse" />
                          Mission Active
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 sm:gap-3">
                        <div className="px-2 sm:px-3 py-1 text-[8px] sm:text-[9px] font-black bg-neon-purple/10 text-neon-purple border border-neon-purple/20 rounded-md uppercase tracking-widest flex items-center gap-2">
                          <Zap className="w-3 h-3" />
                          {project.backendId}
                        </div>
                        {project.rollNo && (
                          <div className="px-2 sm:px-3 py-1 text-[8px] sm:text-[9px] font-black bg-neon-cyan/5 text-neon-cyan border border-neon-cyan/10 rounded-md uppercase tracking-widest">
                            ID: {project.rollNo}
                          </div>
                        )}
                        {project.section && (
                          <div className="px-2 sm:px-3 py-1 text-[8px] sm:text-[9px] font-black bg-white/5 text-white/40 border border-white/10 rounded-md uppercase tracking-widest">
                            SEC: {project.section}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-mono text-white/60 uppercase tracking-widest">
                        <Activity className="w-3 h-3 text-neon-cyan" />
                        Lead: <span className="text-white">{project.name}</span>
                      </div>
                      {project.email && (
                        <div className="text-[8px] sm:text-[9px] font-mono text-white/30 lowercase tracking-wider ml-5 break-all">
                          {project.email}
                        </div>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-white/40 font-mono leading-relaxed max-w-xl border-l border-white/10 pl-4">
                      {project.abstractText}
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-start lg:items-end gap-6 w-full lg:min-w-[180px]">
                    <div className="w-full space-y-3">
                      <div className="text-[8px] sm:text-[9px] font-black text-white/20 uppercase tracking-[0.3em] lg:text-right">Node Address</div>
                      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-black/50 rounded-xl border border-white/5 group-hover:border-neon-cyan/30 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_8px_rgba(57,255,20,0.5)]" />
                        <code className="text-[10px] sm:text-xs font-mono font-bold text-white/60 group-hover:text-neon-cyan">
                          {project.frontendIp}
                        </code>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setDeleteId(project.id)}
                        className="p-3 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl border border-rose-500/20 transition-all group/del"
                        title="Purge Entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

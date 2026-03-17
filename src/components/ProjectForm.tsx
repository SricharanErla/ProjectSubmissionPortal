import React, { useState, useEffect, useMemo, useRef, forwardRef } from 'react';
import { saveProject } from '../services/api';
import { 
  Zap, 
  ShieldCheck, 
  Database, 
  Globe, 
  Cpu, 
  Rocket, 
  Trophy, 
  Target, 
  ChevronRight,
  AlertCircle,
  Terminal,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

// --- Types ---
interface FormData {
  name: string;
  rollNo: string;
  section: string;
  email: string;
  projectName: string;
  abstract: string;
  frontendIp: string;
  backendIp: string;
  backendId: string;
}

// --- Constants ---
const UPLINK_STEPS = [
  "ENCRYPTING DATA PACKET...",
  "BYPASSING SECURITY PROTOCOLS...",
  "ESTABLISHING SECURE TUNNEL...",
  "VERIFYING CHECKSUM...",
  "COMMITTING TO NEURAL REGISTRY...",
  "SYNCHRONIZING GLOBAL NODES..."
];

const FIELD_XP = 150; // XP per field filled

// --- Sub-Components ---

/**
 * Gamified Loader: Rocket Launch Concept
 */
function MissionLoader() {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 100 : prev + 1));
    }, 30);

    const stepInterval = setInterval(() => {
      setStepIndex(prev => (prev + 1) % UPLINK_STEPS.length);
    }, 600);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-50 bg-cyber-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-10"
    >
      <div className="w-full max-w-sm space-y-12 text-center">
        <div className="relative h-40 flex items-center justify-center">
          {/* Rocket Animation */}
          <motion.div
            animate={{ 
              y: [-10, 10, -10],
              rotate: [0, 1, -1, 0]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <Rocket className="w-20 h-20 text-neon-cyan drop-shadow-[0_0_20px_rgba(0,243,255,0.8)]" />
            
            {/* Engine Flame */}
            <motion.div 
              animate={{ 
                scaleY: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ duration: 0.2, repeat: Infinity }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4 h-12 bg-gradient-to-t from-transparent via-neon-purple to-neon-cyan blur-sm rounded-full"
            />
          </motion.div>

          {/* Speed Lines */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 200, opacity: [0, 1, 0] }}
              transition={{ 
                duration: 0.5, 
                repeat: Infinity, 
                delay: i * 0.1,
                ease: "linear"
              }}
              className="absolute w-px h-10 bg-white/20"
              style={{ left: `${20 + i * 15}%` }}
            />
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <div className="text-left">
              <div className="text-[10px] font-black text-neon-cyan tracking-[0.3em] mb-1">MISSION STATUS</div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={stepIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="text-xs font-mono text-white/80"
                >
                  {UPLINK_STEPS[stepIndex]}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-white tracking-tighter">{progress}%</div>
            </div>
          </div>
          
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-0.5">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan bg-[length:200%_auto] animate-[gradient_3s_linear_infinite] rounded-full shadow-[0_0_15px_rgba(0,243,255,0.5)]"
            />
          </div>
        </div>

        <div className="flex justify-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <ShieldCheck className={`w-6 h-6 ${progress > 30 ? 'text-neon-green' : 'text-white/10'} transition-colors duration-500`} />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Secure</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Globe className={`w-6 h-6 ${progress > 60 ? 'text-neon-cyan' : 'text-white/10'} transition-colors duration-500`} />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Uplink</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Database className={`w-6 h-6 ${progress > 90 ? 'text-neon-purple' : 'text-white/10'} transition-colors duration-500`} />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">Commit</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Success Screen with Badge and XP
 */
function SuccessScreen({ xp, onReset }: { xp: number, onReset: () => void }) {
  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00f3ff', '#bc13fe', '#39ff14']
    });
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="absolute inset-0 z-50 bg-cyber-black flex flex-col items-center justify-center p-10 text-center"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-24 h-24 bg-neon-green/10 rounded-full flex items-center justify-center border-2 border-neon-green mb-8 neon-green-glow"
      >
        <Trophy className="w-12 h-12 text-neon-green" />
      </motion.div>

      <h2 className="text-4xl font-black text-white mb-4 tracking-tighter">MISSION COMPLETED</h2>
      <p className="text-white/60 font-mono text-sm mb-10 max-w-xs">
        Project data has been successfully synchronized with the global neural registry.
      </p>

      <div className="grid grid-cols-2 gap-4 w-full max-w-xs mb-12">
        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
          <div className="text-[10px] text-white/40 uppercase mb-1">XP EARNED</div>
          <div className="text-2xl font-black text-neon-cyan">+{xp}</div>
        </div>
        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
          <div className="text-[10px] text-white/40 uppercase mb-1">RANK</div>
          <div className="text-2xl font-black text-neon-purple">ELITE</div>
        </div>
      </div>

      <button
        onClick={onReset}
        className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-neon-cyan transition-colors"
      >
        NEW MISSION
      </button>
    </motion.div>
  );
}

/**
 * Custom Gamified Input
 */
const GamifiedInput = forwardRef<HTMLInputElement | HTMLTextAreaElement, { 
  label: string, 
  id: string, 
  name: string, 
  value: string, 
  onChange: (e: any) => void, 
  onKeyDown?: (e: React.KeyboardEvent) => void,
  placeholder: string,
  type?: string,
  required?: boolean,
  isTextArea?: boolean
}>(({ 
  label, 
  id, 
  name, 
  value, 
  onChange, 
  onKeyDown,
  placeholder, 
  type = "text",
  required = false,
  isTextArea = false
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const isValid = value.length > 0;

  return (
    <div className="space-y-2 relative group">
      <div className="flex justify-between items-center px-1">
        <label htmlFor={id} className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-300 ${isFocused ? 'text-neon-cyan' : 'text-white/40'}`}>
          {label}
        </label>
        {isValid && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-neon-green">
            <ShieldCheck className="w-3 h-3" />
          </motion.div>
        )}
      </div>
      
      <div className="relative">
        {isTextArea ? (
          <textarea
            ref={ref as any}
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            rows={3}
            className={`w-full px-4 py-4 rounded-lg bg-black/40 border transition-all duration-300 resize-none font-mono text-sm text-white placeholder:text-white/5 outline-none ${
              isFocused ? 'border-neon-cyan ring-1 ring-neon-cyan/20 shadow-[0_0_20px_rgba(0,243,255,0.1)]' : 'border-white/10'
            } ${isValid ? 'border-neon-green/30' : ''}`}
            placeholder={placeholder}
          />
        ) : (
          <input
            ref={ref as any}
            type={type}
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`w-full px-4 py-4 rounded-lg bg-black/40 border transition-all duration-300 font-mono text-sm text-white placeholder:text-white/5 outline-none ${
              isFocused ? 'border-neon-cyan ring-1 ring-neon-cyan/20 shadow-[0_0_20px_rgba(0,243,255,0.1)]' : 'border-white/10'
            } ${isValid ? 'border-neon-green/30' : ''}`}
            placeholder={placeholder}
          />
        )}

        {/* Focus Glow Effect */}
        <AnimatePresence>
          {isFocused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute -inset-0.5 bg-neon-cyan/20 blur-md rounded-lg -z-10"
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});

// --- Main Component ---

export default function ProjectForm({ onProjectSaved }: { onProjectSaved: () => void }) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    rollNo: '',
    section: '',
    email: '',
    projectName: '',
    abstract: '',
    frontendIp: '',
    backendIp: '',
    backendId: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  
  const inputRefs = useRef<(HTMLInputElement | HTMLTextAreaElement | null)[]>([]);

  // Calculate Progress and XP
  const { progress, xp, isFormValid } = useMemo(() => {
    const fields = Object.values(formData) as string[];
    const filledFields = fields.filter(f => f.length > 0).length;
    const totalFields = fields.length;
    
    // Required fields for validity
    const requiredFields = [
      formData.name, 
      formData.projectName, 
      formData.abstract, 
      formData.frontendIp, 
      formData.backendId
    ];
    const isFormValid = requiredFields.every(f => f.length > 0);

    return {
      progress: Math.round((filledFields / totalFields) * 100),
      xp: filledFields * FIELD_XP,
      isFormValid
    };
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter') {
      // Don't prevent default for textareas unless we want to move focus
      if (e.currentTarget.tagName === 'TEXTAREA' && !e.shiftKey) {
        // For textarea, Enter usually adds a newline. 
        // But in this gamified form, maybe Enter should move to next field?
        // Let's stick to Enter moving focus for all fields to speed up completion.
        e.preventDefault();
      } else if (e.currentTarget.tagName === 'INPUT') {
        e.preventDefault();
      } else {
        return;
      }

      const nextInput = inputRefs.current[index + 1];
      if (nextInput) {
        nextInput.focus();
      } else if (isFormValid) {
        handleSubmit(e as any);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isFormValid) {
      setStatus('error');
      setMessage('// ERROR: REQUIRED_FIELDS_MISSING');
      return;
    }

    setStatus('loading');
    const startTime = Date.now();
    
    try {
      await saveProject(formData);
      
      const elapsed = Date.now() - startTime;
      if (elapsed < 3000) {
        await new Promise(resolve => setTimeout(resolve, 3000 - elapsed));
      }

      setStatus('success');
      onProjectSaved();
    } catch (error) {
      setStatus('error');
      setMessage('// CRITICAL_FAILURE: ' + (error instanceof Error ? error.message.toUpperCase() : 'UNKNOWN_ERROR'));
    }
  };

  const resetForm = () => {
    setFormData({ 
      name: '', 
      rollNo: '', 
      section: '', 
      email: '', 
      projectName: '', 
      abstract: '', 
      frontendIp: '', 
      backendIp: '', 
      backendId: '' 
    });
    setStatus('idle');
    setMessage('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      {/* Background Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 animate-pulse" />
      
      <div className="relative p-8 md:p-10 bg-cyber-gray/90 backdrop-blur-3xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden min-h-[700px] flex flex-col">
        
        {/* Progress Header */}
        <div className="mb-12 space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center">
                <Target className="w-5 h-5 text-neon-cyan" />
              </div>
              <div>
                <h2 className="text-xl font-black text-white tracking-tighter uppercase">Mission: Project Uplink</h2>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                  <span className="text-[8px] font-mono text-white/40 uppercase tracking-[0.2em]">System Ready</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">CURRENT XP</div>
              <motion.div 
                key={xp}
                initial={{ scale: 1.2, color: '#00f3ff' }}
                animate={{ scale: 1, color: '#fff' }}
                className="text-2xl font-black tracking-tighter"
              >
                {xp}
              </motion.div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-mono text-white/60 uppercase tracking-widest">
              <span>Completion Progress</span>
              <span className="text-neon-cyan">{progress}%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
              <motion.div 
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple shadow-[0_0_10px_rgba(0,243,255,0.3)]"
              />
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 flex-grow">
          {/* Neural Feedback Line */}
          <div className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-lg font-mono text-[9px] text-neon-cyan/60 uppercase tracking-[0.2em]">
            <Terminal className="w-3 h-3" />
            <span className="animate-pulse">
              {status === 'loading' ? 'Uplink in progress...' : 
               status === 'error' ? 'System failure detected' :
               isFormValid ? 'All systems nominal. Ready for launch.' :
               'Awaiting neural input sequence...'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GamifiedInput
              ref={el => inputRefs.current[0] = el}
              label="Project Identifier"
              id="projectName"
              name="projectName"
              value={formData.projectName}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyDown(e, 0)}
              placeholder="e.g. NEURAL_CORE_V1"
              required
            />
            <GamifiedInput
              ref={el => inputRefs.current[1] = el}
              label="Lead Developer"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyDown(e, 1)}
              placeholder="Enter your handle"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GamifiedInput
              ref={el => inputRefs.current[2] = el}
              label="Roll ID"
              id="rollNo"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyDown(e, 2)}
              placeholder="00X00X0000"
            />
            <GamifiedInput
              ref={el => inputRefs.current[3] = el}
              label="Sector"
              id="section"
              name="section"
              value={formData.section}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyDown(e, 3)}
              placeholder="CSE-X"
            />
            <GamifiedInput
              ref={el => inputRefs.current[4] = el}
              label="Comms Link"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyDown(e, 4)}
              type="email"
              placeholder="user@neural.net"
            />
          </div>

          <GamifiedInput
            ref={el => inputRefs.current[5] = el}
            label="Data Abstract"
            id="abstract"
            name="abstract"
            value={formData.abstract}
            onChange={handleChange}
            onKeyDown={(e) => handleKeyDown(e, 5)}
            placeholder="Describe your mission objectives..."
            isTextArea
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GamifiedInput
              ref={el => inputRefs.current[6] = el}
              label="Frontend Node"
              id="frontendIp"
              name="frontendIp"
              value={formData.frontendIp}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyDown(e, 6)}
              placeholder="0.0.0.0"
              required
            />
            <GamifiedInput
              ref={el => inputRefs.current[7] = el}
              label="Backend Node"
              id="backendIp"
              name="backendIp"
              value={formData.backendIp}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyDown(e, 7)}
              placeholder="0.0.0.0"
            />
            <GamifiedInput
              ref={el => inputRefs.current[8] = el}
              label="Core ID"
              id="backendId"
              name="backendId"
              value={formData.backendId}
              onChange={handleChange}
              onKeyDown={(e) => handleKeyDown(e, 8)}
              placeholder="CORE-000"
              required
            />
          </div>

          <div className="pt-6">
            <motion.button
              whileHover={isFormValid ? { scale: 1.02, y: -2 } : {}}
              whileTap={isFormValid ? { scale: 0.98 } : {}}
              type="submit"
              disabled={!isFormValid || status === 'loading'}
              className={`w-full group relative py-4 sm:py-5 px-6 sm:px-8 rounded-xl font-black uppercase tracking-[0.2em] sm:tracking-[0.4em] text-[10px] sm:text-xs transition-all duration-500 overflow-hidden flex items-center justify-center gap-4 ${
                isFormValid 
                  ? 'bg-white text-black hover:bg-neon-cyan shadow-[0_0_30px_rgba(255,255,255,0.1)]' 
                  : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5'
              }`}
            >
              {isFormValid && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              )}
              
              {isFormValid ? (
                <>
                  <Rocket className="w-4 h-4 group-hover:animate-bounce" />
                  LAUNCH MISSION
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              ) : (
                <>
                  <Terminal className="w-4 h-4" />
                  AWAITING DATA...
                </>
              )}
            </motion.button>

            <AnimatePresence>
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`mt-6 p-4 rounded-lg border flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest ${
                    status === 'error' ? 'bg-rose-500/10 border-rose-500/20 text-rose-500' : 'bg-neon-green/10 border-neon-green/20 text-neon-green'
                  }`}
                >
                  <AlertCircle className="w-4 h-4" />
                  {message}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </form>

        {/* Footer Stats */}
        <div className="mt-12 pt-8 border-t border-white/5 flex justify-between items-center">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
              <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest">Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
              <span className="text-[8px] font-mono text-white/30 uppercase tracking-widest">Neural Link</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-white/20">
            <Sparkles className="w-3 h-3" />
            <span className="text-[8px] font-mono uppercase tracking-[0.3em]">V3.0_STABLE</span>
          </div>
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {status === 'loading' && <MissionLoader />}
          {status === 'success' && <SuccessScreen xp={xp} onReset={resetForm} />}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

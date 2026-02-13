import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { 
  Clock, 
  MessageSquare, 
  Send, 
  Cpu, 
  X, 
  Minimize2, 
  Terminal,
  Activity
} from 'lucide-react';

// Imports des pages (Assurez-vous que les fichiers correspondent aux noms donnés précédemment)
import Home from './pages/Home';
import CorporateAbout from './pages/Agency'; // Ancien "Agency"
import ReservationPortal from './pages/Booking'; // Ancien "Booking"
import MissionBriefing from './pages/DestinationDetail'; // Ancien "DestinationDetail"

// --- COMPOSANT NAVIGATION ---
function NavBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      {/* Barre de progression de lecture */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 to-amber-400 origin-left z-[70] shadow-[0_0_10px_rgba(245,158,11,0.5)]"
        style={{ scaleX }}
      />
      
      <nav className="fixed w-full z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center text-black shadow-lg group-hover:shadow-amber-500/20 transition-all">
                <Clock className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-white tracking-wide">CHRONOS</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 group-hover:text-amber-500 transition-colors">Agency</span>
              </div>
            </Link>

            {/* Liens Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              <NavLink to="/">QG & Missions</NavLink>
              <NavLink to="/agence">L'Agence</NavLink>
              <Link 
                to="/reservation" 
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-amber-500 px-6 py-2.5 rounded-full font-bold transition-all hover:scale-105 hover:border-amber-500/50 flex items-center gap-2"
              >
                <Terminal size={16} /> Accès Réservation
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

function NavLink({ to, children }) {
  return (
    <Link 
      to={to} 
      className="text-sm font-medium text-slate-400 hover:text-white transition-colors relative group py-2"
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

// --- COMPOSANT CHATBOT QUANTIQUE ---
function QuantumChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Liaison établie. Je suis I.A.N (Intelligence Artificielle de Navigation). Quelle époque souhaitez-vous analyser ?", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isProcessing) return;

    const userMsg = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsProcessing(true);

    try {
      const apiKey = import.meta.env.VITE_MISTRAL_API_KEY;
      if (!apiKey) throw new Error("Clé d'accréditation manquante (.env)");

      // Contexte Système Immersif
      const systemPrompt = "Tu es I.A.N, l'assistant IA de l'agence temporelle Chronos. Ton ton est technique, précis mais courtois, comme un ordinateur de bord avancé. Tu aides les utilisateurs à choisir des voyages temporels (Paris 1889, Rome Antique, Crétacé). Utilise un vocabulaire 'voyage temporel' (continuum, paradoxe, coordonnées). Sois concis.";

      const history = messages.map(m => ({ 
        role: m.sender === 'bot' ? 'assistant' : 'user', 
        content: m.text 
      }));

      const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
        method: 'POST',
        headers: { 
           'Content-Type': 'application/json', 
           'Authorization': `Bearer ${apiKey}` 
        },
        body: JSON.stringify({ 
          model: "mistral-tiny", 
          messages: [{ role: "system", content: systemPrompt }, ...history, { role: "user", content: userMsg.text }] 
        })
      });

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content || "Erreur de décryptage du signal.";
      
      setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, sender: 'bot' }]);
    } catch (err) {
      setMessages(prev => [...prev, { id: Date.now() + 1, text: "⚠️ ERREUR SYSTÈME : Connexion au serveur temporel perdue.", sender: 'bot' }]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] font-sans">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center justify-center w-16 h-16 bg-slate-900 border border-amber-500/50 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] transition-all"
          >
            <div className="absolute inset-0 rounded-full border border-amber-500/30 animate-ping opacity-20" />
            <MessageSquare className="w-6 h-6 text-amber-500 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full" />
          </motion.button>
        )}

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? 'auto' : '550px'
            }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="w-[350px] md:w-[400px] bg-[#0a0a0a] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-slate-900/80 p-4 border-b border-slate-800 flex justify-between items-center backdrop-blur-md cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-100">I.A.N.</h3>
                  <p className="text-[10px] text-emerald-500 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> ONLINE
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }} className="text-slate-500 hover:text-white"><Minimize2 size={16} /></button>
                <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-red-400"><X size={16} /></button>
              </div>
            </div>

            {/* Chat Area */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-5">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-amber-600 text-white rounded-br-none shadow-lg' 
                          : 'bg-slate-800 border border-slate-700 text-slate-300 rounded-bl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  
                  {isProcessing && (
                    <div className="flex justify-start">
                      <div className="bg-slate-800/50 border border-slate-700/50 px-4 py-2 rounded-full rounded-bl-none flex items-center gap-2">
                        <Cpu className="w-3 h-3 text-amber-500 animate-spin" />
                        <span className="text-xs text-slate-400 font-mono animate-pulse">Traitement des données...</span>
                      </div>
                    </div>
                  )}
                  <div ref={scrollRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800">
                  <div className="relative flex items-center">
                    <input 
                      type="text" 
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Entrez vos coordonnées..." 
                      className="w-full bg-black border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-sm text-slate-200 focus:outline-none focus:border-amber-500/50 transition-colors placeholder:text-slate-600"
                      disabled={isProcessing}
                    />
                    <button 
                      type="submit" 
                      disabled={!inputValue.trim() || isProcessing}
                      className="absolute right-2 p-1.5 bg-amber-600 rounded-lg text-white hover:bg-amber-500 disabled:opacity-50 disabled:bg-slate-700 transition-colors"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- APP ROOT ---
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-slate-200 selection:bg-amber-500/30">
        <NavBar />
        
        {/* ScrollToTop Helper (Optionnel : remonte en haut à chaque changement de page) */}
        <ScrollHandler />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/agence" element={<CorporateAbout />} />
          <Route path="/reservation" element={<ReservationPortal />} />
          <Route path="/destination/:id" element={<MissionBriefing />} />
          {/* Route Fallback 404 */}
          <Route path="*" element={<div className="pt-32 text-center text-slate-500">Erreur 404: Timeline perdue</div>} />
        </Routes>

        <QuantumChat />
      </div>
    </Router>
  );
}

// Petit utilitaire pour reset le scroll lors de la navigation
function ScrollHandler() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default App;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Sparkles, 
  Play, 
  Clock, 
  MapPin, 
  Globe, 
  ArrowDownCircle 
} from 'lucide-react';
import { destinations } from '../destinations';
import QuizModal from '../components/QuizModal'; // Assumant que le composant existe

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

// Sous-composant : Carte de Destination (Style "Fichier Confidentiel")
const TimeCapsuleCard = ({ data }) => (
  <motion.div 
    variants={itemVariants}
    className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-900/20"
  >
    {/* Image Container */}
    <div className="relative h-72 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
      <img 
        src={data.image} 
        alt={data.title} 
        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out" 
      />
      
      {/* Badge Année */}
      <div className="absolute top-4 left-4 z-20">
        <div className="bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
          <Clock className="w-3 h-3 text-amber-500" />
          <span className="text-xs font-mono font-bold text-white tracking-widest">{data.year}</span>
        </div>
      </div>

      {/* Badge Prix */}
      <div className="absolute bottom-4 right-4 z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <div className="bg-amber-500 text-black font-bold px-4 py-1 rounded-full text-sm">
          {data.price}
        </div>
      </div>
    </div>

    {/* Contenu */}
    <div className="p-6 relative">
      <div className="flex gap-2 mb-4">
        {data.tags.slice(0, 2).map(tag => (
          <span key={tag} className="text-[10px] uppercase tracking-wider text-slate-500 border border-slate-800 px-2 py-1 rounded-md">
            {tag}
          </span>
        ))}
      </div>

      <h3 className="text-2xl font-serif font-bold text-slate-100 mb-2 group-hover:text-amber-400 transition-colors">
        {data.title}
      </h3>
      
      <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2">
        {data.description}
      </p>

      <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Globe size={14} />
          <span>Statut: <span className="text-emerald-500">Ouvert</span></span>
        </div>
        
        <Link 
          to={`/destination/${data.id}`} 
          className="text-amber-500 text-sm font-bold flex items-center gap-2 group-hover:translate-x-1 transition-transform"
        >
          Accéder au dossier <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  </motion.div>
);

export default function Home() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <div className="bg-[#050505] min-h-screen selection:bg-amber-500/30">
      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />

      {/* --- HERO SECTION IMMERSIVE --- */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Vidéo de fond avec overlay "Scanline" */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay loop muted playsInline 
            className="w-full h-full object-cover opacity-60 scale-105"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-1610-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        {/* Contenu Hero */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-900/10 text-amber-400 text-xs font-mono uppercase tracking-widest mb-8 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Système Chronos Connecté
            </div>

            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 tracking-tight leading-[1.1]">
              Le Temps est votre <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
                Nouvelle Frontière
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              Dépassez les limites du présent. L'Agence Chronos vous ouvre les portes de l'Histoire avec une sécurité quantique absolue.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <a 
                href="#missions" 
                className="group relative bg-white text-black px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 overflow-hidden transition-all hover:scale-105"
              >
                <span className="relative z-10">Explorer le Catalogue</span>
                <Play className="w-4 h-4 relative z-10 fill-current" />
                <div className="absolute inset-0 bg-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </a>

              <button 
                onClick={() => setIsQuizOpen(true)}
                className="group px-8 py-4 rounded-full border border-white/20 text-white font-medium text-lg flex items-center gap-3 hover:bg-white/5 backdrop-blur-sm transition-all hover:border-amber-500/50"
              >
                <Sparkles className="w-5 h-5 text-amber-500 group-hover:rotate-12 transition-transform" />
                <span>Calibrage Neural (Quiz)</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500 animate-bounce"
        >
          <ArrowDownCircle size={32} strokeWidth={1} />
        </motion.div>
      </section>

      {/* --- MISSION GRID SECTION --- */}
      <section id="missions" className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-slate-800">
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl font-serif font-bold text-white mb-2">Protocoles Actifs</h2>
              <p className="text-slate-400">Sélectionnez une fenêtre temporelle disponible.</p>
            </motion.div>
            
            <motion.div variants={itemVariants} className="mt-6 md:mt-0 flex gap-4">
              <div className="text-right hidden md:block">
                <div className="text-xs text-slate-500 uppercase tracking-widest">Capacité Réseau</div>
                <div className="text-amber-500 font-mono">98.4% STABLE</div>
              </div>
            </motion.div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <TimeCapsuleCard key={dest.id} data={dest} />
            ))}
          </div>
          
        </motion.div>
      </section>
    </div>
  );
}
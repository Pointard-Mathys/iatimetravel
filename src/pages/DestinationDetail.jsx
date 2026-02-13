import React, { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Info,
  AlertTriangle
} from 'lucide-react';
import { destinations } from '../destinations';

export default function MissionBriefing() {
  const { id } = useParams();
  const expedition = destinations.find(d => d.id === parseInt(id));
  const containerRef = useRef(null);

  // Parallaxe pour l'image Hero
  const { scrollYProgress } = useScroll({ target: containerRef });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacityBg = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  if (!expedition) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#050505] text-amber-500 font-mono">
        <AlertTriangle className="mr-2" /> ERREUR 404 : COORDONNÉES TEMPORELLES INVALIDES
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-slate-300 font-sans selection:bg-amber-500/30">
      
      {/* --- HERO SECTION --- */}
      <div className="relative h-[85vh] overflow-hidden">
        {/* Image de fond avec Parallaxe */}
        <motion.div 
          style={{ y: yBg, opacity: opacityBg }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={expedition.image} 
            alt={expedition.title} 
            className="w-full h-full object-cover scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
        </motion.div>

        {/* Contenu Hero */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end pb-20 px-6 max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link 
              to="/destinations" 
              className="inline-flex items-center text-xs font-bold tracking-widest uppercase text-amber-500 mb-6 hover:text-amber-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Retour au catalogue
            </Link>

            <div className="flex items-center gap-4 mb-4 text-slate-400 text-sm font-mono tracking-wider">
              <span className="bg-white/10 px-2 py-1 rounded">ID: {expedition.id.toString().padStart(4, '0')}</span>
              <span className="flex items-center gap-2"><MapPin size={14} /> COORDINATES LOCKED</span>
            </div>

            <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight">
              {expedition.title}
            </h1>

            {/* Barre de stats rapide */}
            <div className="flex flex-wrap gap-6 md:gap-12 border-t border-white/10 pt-6">
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-1">Époque Cible</div>
                <div className="text-2xl text-amber-500 font-serif flex items-center gap-2">
                  <Calendar className="w-5 h-5" /> {expedition.year}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-1">Durée Max</div>
                <div className="text-xl text-slate-200 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-slate-600" /> 72 Heures
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-widest mb-1">Difficulté</div>
                <div className="flex gap-1 mt-1.5">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className={`h-2 w-6 rounded-sm ${i <= 3 ? 'bg-amber-500' : 'bg-slate-800'}`} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* --- CONTENU PRINCIPAL --- */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* Colonne de Gauche : Narration */}
          <div className="lg:col-span-7 space-y-12">
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Info size={16} /> Briefing de Mission
              </h3>
              <div className="prose prose-lg prose-invert prose-p:text-slate-300 prose-headings:font-serif prose-headings:text-white">
                <p className="lead text-2xl font-serif text-slate-200 italic mb-6">
                  "{expedition.description}"
                </p>
                <p>
                  Nos historiens de terrain ont préparé une reconstitution fidèle à 99.8%. 
                  En acceptant cette mission, vous serez équipé de nano-implants linguistiques temporaires 
                  vous permettant de converser couramment en dialecte local.
                </p>
                <p>
                  <strong className="text-white">Attention :</strong> Le protocole de non-intervention est strict. 
                  Vous êtes un observateur, un fantôme dans la machine temporelle. Toute tentative de modification 
                  d'événements majeurs déclenchera une extraction d'urgence immédiate.
                </p>
              </div>
            </motion.section>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                <div className="text-amber-500 mb-2"><ShieldCheck size={24} /></div>
                <div className="font-bold text-white mb-1">Sécurité Bio-Active</div>
                <div className="text-sm text-slate-500">Vaccination nano-bot incluse contre les pathogènes d'époque.</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                <div className="text-amber-500 mb-2"><MapPin size={24} /></div>
                <div className="font-bold text-white mb-1">Logement Authentique</div>
                <div className="text-sm text-slate-500">Hébergement en quartier noble ou palais sécurisé.</div>
              </div>
            </motion.div>
          </div>

          {/* Colonne de Droite : Widget Réservation */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-24">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-slate-900/80 backdrop-blur-md border border-slate-700/50 p-8 rounded-2xl shadow-2xl relative overflow-hidden"
              >
                {/* Effet de brillance */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                
                <h3 className="text-2xl font-serif font-bold text-white mb-6">Paramètres de saut</h3>
                
                <div className="space-y-6 mb-8">
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <span className="text-slate-400">Coût du transfert</span>
                    <span className="text-3xl font-bold text-amber-400">{expedition.price}</span>
                  </div>
                  
                  <div className="space-y-3">
                    {['Assurance Paradoxe Incluse', 'Kit Vestimentaire Sur-mesure', 'Extraction d\'urgence 24/7'].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                          <ShieldCheck size={12} className="text-emerald-400" />
                        </div>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <Link 
                  to="/reservation" 
                  className="block w-full py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-black font-bold text-center rounded-lg transition-all transform hover:scale-[1.02] shadow-lg shadow-amber-900/20"
                >
                  INITIALISER LA SÉQUENCE
                </Link>
                
                <div className="mt-4 text-center">
                  <span className="text-xs text-slate-600">Encodage Sécurisé 256-bit Quantum</span>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
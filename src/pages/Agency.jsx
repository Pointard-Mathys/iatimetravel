import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Award, Globe } from 'lucide-react';

// Données statiques extraites pour alléger le rendu
const CORPORATE_PILLARS = [
  {
    id: 'security',
    icon: ShieldCheck,
    title: "Protocole Zéro-Risque",
    desc: "Certification quantique ISO-9001. Nos boucliers temporels garantissent votre intégrité moléculaire à chaque saut."
  },
  {
    id: 'comfort',
    icon: Award,
    title: "Prestige & Discrétion",
    desc: "Intégration sociale parfaite grâce à nos nano-costumes adaptatifs et implants linguistiques temporaires."
  },
  {
    id: 'precision',
    icon: Clock,
    title: "Précision Chronométrique",
    desc: "Arrivez à la seconde près. Notre marge d'erreur est inférieure à la durée de vie d'un boson de Higgs."
  },
  {
    id: 'scope',
    icon: Globe,
    title: "Catalogue Universel",
    desc: "De la Rome antique aux lunes de Jupiter en 3044, aucune frontière temporelle ne nous résiste."
  }
];

// Sous-composant pour les cartes de valeurs
const PillarCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="group relative p-6 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 hover:border-amber-500/50 transition-all duration-300 backdrop-blur-sm overflow-hidden"
  >
    <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative z-10">
      <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-4 text-amber-400 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/20">
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-serif font-semibold text-slate-100 mb-3 group-hover:text-amber-200 transition-colors">
        {title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300">
        {desc}
      </p>
    </div>
  </motion.div>
);

export default function CorporateAbout() {
  return (
    <div className="min-h-screen w-full bg-[#050505] text-slate-200 pt-32 pb-20 px-6">
      
      {/* En-tête avec animation */}
      <motion.header 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto text-center mb-20"
      >
        <div className="inline-block px-4 py-1.5 mb-6 border border-amber-500/30 rounded-full bg-amber-900/10 text-amber-400 text-xs tracking-widest uppercase font-semibold">
          Depuis 2054
        </div>
        <h1 className="text-5xl md:text-7xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-300 to-amber-600 mb-6">
          L'Agence Chronos
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light">
          Architectes de souvenirs éternels. Nous redéfinissons le voyage en faisant du temps votre destination.
        </p>
      </motion.header>

      <main className="max-w-6xl mx-auto space-y-24">
        
        {/* Section Manifesto : Mise en page asymétrique */}
        <section className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white border-l-4 border-amber-500 pl-6">
              Au-delà du tourisme classique
            </h2>
            <div className="pl-7 space-y-4 text-slate-300 leading-7 text-justify">
              <p>
                Chez Chronos, nous avons aboli la notion de "linéarité". 
                Grâce à notre technologie propriétaire de <span className="text-amber-400">Saut Quantique Sécurisé™</span>, 
                le passé n'est plus une terre étrangère, mais une résidence secondaire de luxe.
              </p>
              <p>
                Contrairement aux agences low-cost qui se contentent de simulations VR, 
                nous offrons le réel. L'odeur de la poudre à canon à Waterloo, 
                le goût du vin lors de la Cène, la brise sur le visage de Cléopâtre. 
                Tout cela, sans jamais perturber le continuum espace-temps.
              </p>
            </div>
          </motion.div>

          <motion.div 
            className="lg:col-span-5 relative h-64 lg:h-full rounded-2xl bg-gradient-to-b from-slate-800 to-black border border-slate-800 flex items-center justify-center overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Élément décoratif abstrait */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-600 via-transparent to-transparent animate-pulse" />
            <div className="text-center z-10 p-8">
              <div className="text-6xl font-bold text-white mb-2">100%</div>
              <div className="text-amber-500 tracking-widest uppercase text-sm">Taux de Retour</div>
              <div className="text-xs text-slate-500 mt-2">(littéralement)</div>
            </div>
          </motion.div>
        </section>

        {/* Section Grille des Valeurs */}
        <section>
          <div className="flex items-end justify-between mb-10 border-b border-slate-800 pb-4">
            <h2 className="text-2xl font-serif text-slate-200">Nos Piliers d'Excellence</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_PILLARS.map((item, index) => (
              <PillarCard 
                key={item.id} 
                {...item} 
                delay={index * 0.1} 
              />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}





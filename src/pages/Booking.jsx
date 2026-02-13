import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, MapPin, Ticket, ShieldAlert, ArrowRight, Check } from 'lucide-react';
import { destinations } from '../destinations';

export default function ReservationPortal() {
  // Changement de nom pour coller à l'univers "Agence"
  const [flightManifest, setFlightManifest] = useState({
    fullName: '',
    contactSignal: '',
    targetEra: '',
    departureDate: '',
    paxCount: 1,
    paradoxWaiver: false // Ajout d'une case "Acceptation des risques"
  });

  const [isTransmissionComplete, setTransmissionComplete] = useState(false);

  const updateManifest = (field, value) => {
    setFlightManifest(prev => ({ ...prev, [field]: value }));
  };

  const handleSequenceStart = (e) => {
    e.preventDefault();
    // Simulation d'un délai de traitement quantique
    setTimeout(() => setTransmissionComplete(true), 800);
  };

  const resetPortal = () => {
    setTransmissionComplete(false);
    setFlightManifest(prev => ({ ...prev, fullName: '', contactSignal: '', paradoxWaiver: false }));
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 pt-32 pb-20 px-4 flex items-center justify-center">
      
      <div className="max-w-6xl w-full mx-auto grid lg:grid-cols-5 gap-8">
        
        {/* COLONNE DE GAUCHE : VISUEL / INFO contextuelle */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="bg-gradient-to-br from-slate-900 to-black border border-slate-800 rounded-3xl p-8 h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <h2 className="text-3xl font-serif font-bold text-white mb-6">
              Portail de <br />
              <span className="text-amber-500">Saut Temporel</span>
            </h2>
            
            <div className="space-y-6 text-slate-400 text-sm">
              <p>
                Vous êtes sur le point d'initialiser une procédure de déplacement chronométrique de classe A.
              </p>
              
              <div className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <ShieldAlert className="shrink-0 text-amber-500 w-5 h-5 mt-0.5" />
                <div>
                  <h4 className="text-slate-200 font-semibold mb-1">Avertissement</h4>
                  <p className="text-xs leading-relaxed">
                    Toute interaction avec vos ancêtres directs est strictement prohibée par l'article 4 du Code Temporel.
                  </p>
                </div>
              </div>
            </div>

            {/* Décoration dynamique basée sur la sélection */}
            <div className="mt-12 pt-8 border-t border-slate-800">
              <div className="text-xs uppercase tracking-widest text-slate-500 mb-2">Destination Verrouillée</div>
              <div className="text-2xl font-serif text-white">
                {flightManifest.targetEra || "En attente de coordonnées..."}
              </div>
            </div>
          </div>
        </motion.div>

        {/* COLONNE DE DROITE : FORMULAIRE ou SUCCÈS */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {!isTransmissionComplete ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSequenceStart}
                className="bg-slate-900/40 backdrop-blur-md border border-slate-700/50 rounded-3xl p-8 lg:p-10 shadow-2xl"
              >
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  
                  {/* Sélection Destination */}
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-amber-500/80 uppercase tracking-widest ml-1">
                      Coordonnées Temporelles
                    </label>
                    <div className="relative group">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 group-focus-within:text-amber-400 transition-colors" />
                      <select 
                        required
                        value={flightManifest.targetEra}
                        onChange={(e) => updateManifest('targetEra', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl py-4 pl-12 pr-4 appearance-none focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all cursor-pointer"
                      >
                        <option value="">Sélectionner une époque cible...</option>
                        {destinations.map(dest => (
                          <option key={dest.id} value={dest.title}>
                            {dest.title} • An {dest.year}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Date de départ (présent) */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
                      Date de Départ (T-0)
                    </label>
                    <div className="relative group">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 group-focus-within:text-amber-400 transition-colors" />
                      <input 
                        type="date" 
                        required
                        value={flightManifest.departureDate}
                        onChange={(e) => updateManifest('departureDate', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-amber-500/50 transition-all [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  {/* Nombre de voyageurs */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
                      Effectif (PAX)
                    </label>
                    <div className="relative group">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5 group-focus-within:text-amber-400 transition-colors" />
                      <input 
                        type="number" 
                        min="1" max="6"
                        required
                        value={flightManifest.paxCount}
                        onChange={(e) => updateManifest('paxCount', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-amber-500/50 transition-all"
                      />
                    </div>
                  </div>

                  {/* Identité */}
                  <div className="md:col-span-2 grid md:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
                        Identité du Voyageur
                      </label>
                      <input 
                        type="text" 
                        placeholder="Nom complet"
                        required
                        value={flightManifest.fullName}
                        onChange={(e) => updateManifest('fullName', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl py-4 px-4 focus:outline-none focus:border-amber-500/50 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
                        Fréquence de Contact
                      </label>
                      <input 
                        type="email" 
                        placeholder="email@subspace.com"
                        required
                        value={flightManifest.contactSignal}
                        onChange={(e) => updateManifest('contactSignal', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl py-4 px-4 focus:outline-none focus:border-amber-500/50 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Bouton d'action */}
                <button 
                  type="submit"
                  className="w-full group relative overflow-hidden bg-gradient-to-r from-amber-600 to-amber-500 text-black font-bold py-5 rounded-xl transition-all hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.6)]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Initialiser la Séquence <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
              </motion.form>
            ) : (
              // ÉTAT SUCCÈS : TICKET HOLOGRAPHIQUE
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-slate-900 border border-amber-500/30 rounded-3xl p-10 text-center relative overflow-hidden h-full flex flex-col justify-center items-center"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50" />
                
                <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mb-6 mx-auto border border-amber-500/20">
                  <Ticket className="w-10 h-10 text-amber-500" />
                </div>
                
                <h3 className="text-3xl font-serif text-white mb-2">Réservation Confirmée</h3>
                <p className="text-slate-400 mb-8 max-w-md mx-auto">
                  Votre créneau dans le continuum a été sécurisé. Un officier de liaison prendra contact via {flightManifest.contactSignal} pour la phase de préparation biologique.
                </p>

                <div className="bg-black/40 rounded-xl p-6 w-full max-w-sm border border-slate-800 mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-500 text-xs uppercase">Destination</span>
                    <span className="text-amber-400 font-serif">{flightManifest.targetEra}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs uppercase">Statut</span>
                    <span className="text-emerald-400 text-xs font-bold flex items-center gap-1">
                      <Check size={12} /> CONFIRMÉ
                    </span>
                  </div>
                </div>

                <button 
                  onClick={resetPortal}
                  className="text-amber-500 hover:text-amber-400 text-sm font-semibold tracking-wide border-b border-transparent hover:border-amber-500 transition-all pb-0.5"
                >
                  Effectuer une nouvelle requête
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
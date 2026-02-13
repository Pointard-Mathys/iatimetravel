import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { motion } from 'framer-motion';
import App from './App.jsx';
import './index.css';

/**
 * COMPOSANT : CURSEUR QUANTIQUE
 * Remplace le curseur par défaut par un viseur de précision.
 * Réagit aux clics et aux mouvements.
 */
const QuantumCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Point central précis */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-amber-500 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isClicking ? 0.5 : 1
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      />
      
      {/* Cercle de traînée magnétique */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-amber-500/50 rounded-full pointer-events-none z-[9998]"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isClicking ? 0.8 : 1,
          opacity: isClicking ? 0.8 : 0.4
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
      />
    </>
  );
};

/**
 * COMPOSANT : FILTRE TEXTURE
 * Ajoute un grain cinématographique sur toute l'application
 */
const CinematicOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-[9000] opacity-[0.03] mix-blend-overlay">
    <svg className='w-full h-full'>
      <filter id='noiseFilter'>
        <feTurbulence 
          type='fractalNoise' 
          baseFrequency='0.8' 
          numOctaves='3' 
          stitchTiles='stitch'
        />
      </filter>
      <rect width='100%' height='100%' filter='url(#noiseFilter)' />
    </svg>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Couche d'immersion globale */}
    <CinematicOverlay />
    
    {/* Interface utilisateur (Curseur caché sur mobile via CSS si besoin) */}
    <div className="hidden md:block">
      <QuantumCursor />
    </div>

    {/* Application Principale */}
    <App />
  </React.StrictMode>,
);
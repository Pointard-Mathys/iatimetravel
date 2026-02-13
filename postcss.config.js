/**
 * @file postcss.config.js
 * @description CONFIGURATION DE LA MATRICE DE POST-TRAITEMENT VISUEL
 * @system CHRONOS INTERFACE TERMINAL v4.2
 * @security LEVEL 3 (STYLE_OVERRIDE_PERMITTED)
 */

export default {
  plugins: {
    // MOTEUR DE GÉNÉRATION ATOMIQUE (Tailwind)
    // Compile les classes utilitaires pour l'affichage holographique
    // et gère les systèmes de design réactifs (Mobile/Desktop/Neural).
    tailwindcss: {},

    // PROTOCOLE DE RÉTRO-COMPATIBILITÉ (Autoprefixer)
    // Injecte automatiquement les préfixes vendeurs pour assurer le rendu 
    // sur les navigateurs des époques antérieures (Chrome, Safari, Firefox).
    autoprefixer: {},
  },
}
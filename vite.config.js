import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// -----------------------------------------------------------------------------
// CONFIGURATION DU MOTEUR DE DISTORSION (VITE)
// SYSTÈME : CHRONOS TERMINAL v4.2
// -----------------------------------------------------------------------------

export default defineConfig({
  // MODULES D'EXTENSION
  plugins: [
    react()
  ],

  // RÉSOLUTION SPATIALE (ALIASES)
  resolve: {
    alias: {
      // CORRECTION ICI : utilisation de path.resolve
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },

  // PROTOCOLES DE SERVEUR LOCAL
  server: {
    port: 3000,
    host: true, // Important pour Docker
    strictPort: true,
    watch: {
      usePolling: true // Souvent nécessaire sur Windows avec Docker
    }
  },

  // SÉQUENCE DE COMPILATION (BUILD)
  build: {
    outDir: 'dist',
    sourcemap: false,
    
    // Optimisation de la charge utile (Chunking)
    rollupOptions: {
      output: {
        manualChunks: {
          'core-engine': ['react', 'react-dom', 'react-router-dom'],
          'animation-drive': ['framer-motion'],
          'holographic-icons': ['lucide-react']
        }
      }
    },
    
    chunkSizeWarningLimit: 1000
  }
})
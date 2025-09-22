import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    // Add the base path for GitHub Pages deployment
    base: '/mrluke1618-creators-toolbox/',
    define: {
      // Make the API key available to the app code
      // It will use your GEMINI_API_KEY from .env.local during development,
      // and the API_KEY from GitHub Secrets during the build process.
      'process.env.API_KEY': JSON.stringify(env.API_KEY || env.GEMINI_API_KEY)
    }
  }
})

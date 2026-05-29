import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // --- UBAH BLOK SERVER INI ---
  server: {
    host: 'localhost', // Diubah jadi 'localhost' biar tampilannya teks, bukan angka IP
    port: 2000,        // Diubah ke port 2000 sesuai keinginanmu
    strictPort: true,  // Biar gak pindah-pindah port kalo error
    open: true         // Otomatis buka browser pas lo jalanin npm run dev
  },
  // ---------------------------------
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
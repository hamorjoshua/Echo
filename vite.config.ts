import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'Cross-Examination',
      shortName: 'Echo',
      description: 'Each question you ask goes straight into opposing counsel’s hand.',
      bar: '#066964',
      paper: '#faf9f5',
    }),
  ],
})

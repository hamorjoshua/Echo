import { defineConfig } from 'vite'
import { frame } from './src/frame/plugin.ts'

export default defineConfig({
  plugins: [
    frame({
      name: 'The Mirror Grimoire',
      shortName: 'Echo',
      description: 'A spell-drafting duel against your own reflection.',
      bar: '#066964',
      paper: '#faf9f5',
    }),
  ],
})

/* Orbital Cinema: static assets are already deployment-ready; this build step validates the entry file. */
import { access } from 'node:fs/promises'

await access(new URL('./client/index.html', import.meta.url))
console.log('Orbital Cinema build ready.')

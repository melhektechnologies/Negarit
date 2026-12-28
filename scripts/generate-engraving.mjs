import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Original polar curves, drawn as a print engraving around the NEGARIT emblem.
const curves = Array.from({ length: 30 }, (_, index) => {
  const points = Array.from({ length: 361 }, (_, step) => {
    const angle = (step / 360) * Math.PI * 2
    const radius = 143 + index * 2 + (23 + index * 0.35) * Math.cos(12 * angle + index * 0.09)
      + 7 * Math.cos(24 * angle - index * 0.05)
    const x = (260 + radius * Math.cos(angle)).toFixed(2)
    const y = (260 + radius * Math.sin(angle)).toFixed(2)
    return `${step === 0 ? 'M' : 'L'}${x} ${y}`
  })
  return `<path d="${points.join('')}Z"/>`
}).join('\n')

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 520" fill="none">
<g stroke="#21150e" stroke-width=".85" stroke-linejoin="round" opacity=".84">
${curves}
</g>
<g stroke="#21150e" opacity=".55" stroke-width=".8">
<circle cx="260" cy="260" r="99"/>
<circle cx="260" cy="260" r="105" stroke-dasharray="1 4"/>
<path d="M260 10v12m0 476v12M10 260h12m476 0h12"/>
</g>
</svg>`

writeFileSync(fileURLToPath(new URL('../public/images/negarit-engraving.svg', import.meta.url)), svg)

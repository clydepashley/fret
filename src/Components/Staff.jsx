import React from 'react'
import { clefs, getStaffStep, isSharp } from '../Notes'

// Layout, in viewBox units. Lines are 8 apart, so each staff step is 4.
const STEP = 4
const BOTTOM_LINE_Y = 68
const NOTE_X = 43
const INK = '#4f2840'
const LINE = '#8e8e93'

// Glyph placement is tuned for the Noto Music font loaded in App.css.
const clefGlyphs = {
  treble: { glyph: '\u{1D11E}', x: 2, y: 68, size: 32 },
  bass: { glyph: '\u{1D122}', x: 2, y: 64.8, size: 32 },
}

const Sharp = ({ x, y }) => (
  <g stroke={INK} strokeLinecap="butt">
    <path strokeWidth="0.8" d={`M${x - 1.5} ${y - 5.5}v12M${x + 1.5} ${y - 6.5}v12`} />
    <path strokeWidth="1.7" d={`M${x - 3.5} ${y - 1}l7 -2M${x - 3.5} ${y + 3}l7 -2`} />
  </g>
)

// One note on a five-line staff. `midi` is the written pitch.
export const Staff = ({ clef, midi }) => {
  const position = getStaffStep(midi) - clefs[clef].bottomLineStep
  const y = BOTTOM_LINE_Y - position * STEP
  const ledgers = []
  for (let p = -2; p >= position; p -= 2) ledgers.push(p)
  for (let p = 10; p <= position; p += 2) ledgers.push(p)
  const stemUp = position < 4
  const { glyph, x, y: glyphY, size } = clefGlyphs[clef]

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 100">
      <path
        stroke={LINE}
        strokeWidth="0.8"
        d={[0, 2, 4, 6, 8].map(p => `M2 ${BOTTOM_LINE_Y - p * STEP}h52`).join('')}
      />
      <text
        x={x}
        y={glyphY}
        fontSize={size}
        fill={INK}
        aria-hidden="true"
        fontFamily="'Noto Music', 'Apple Symbols', 'Segoe UI Symbol', 'Noto Sans Symbols2', serif"
      >
        {glyph}
      </text>
      <path
        stroke={LINE}
        strokeWidth="0.8"
        d={ledgers.map(p => `M${NOTE_X - 8} ${BOTTOM_LINE_Y - p * STEP}h16`).join('')}
      />
      {isSharp(midi) ? <Sharp x={NOTE_X - 12} y={y} /> : null}
      <ellipse
        cx={NOTE_X}
        cy={y}
        rx="4.9"
        ry="3.4"
        fill={INK}
        transform={`rotate(-20 ${NOTE_X} ${y})`}
      />
      <path
        stroke={INK}
        strokeWidth="1"
        d={stemUp ? `M${NOTE_X + 4.4} ${y - 1}v-25` : `M${NOTE_X - 4.4} ${y + 1}v25`}
      />
    </svg>
  )
}

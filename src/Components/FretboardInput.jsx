import React from 'react'
import styled from 'styled-components'
import { FRETS } from '../Instruments'

// A tappable neck. It is laid out like the zoomed-in character view: nut on
// the right, lowest string at the top. Frets are evenly spaced so every cell
// is big enough to tap.
const CELL_W = 30
const CELL_H = 30
const NUT_W = 6
const LABEL_H = 16
const BOARD_W = FRETS * CELL_W

const Svg = styled.svg`
  display: block;
  width: calc(var(--u) * 94);
  margin: calc(var(--u) * 2) auto;
  touch-action: manipulation;
`

const Cell = styled.rect`
  fill: transparent;
  cursor: pointer;

  /* Touch screens keep :hover on the last tapped cell, so limit it to mice. */
  @media (hover: hover) {
    :hover {
      fill: rgba(255, 255, 255, 0.25);
    }
  }

  :active {
    fill: rgba(128, 209, 158, 0.8);
  }
`

const fretX = fret => BOARD_W - fret * CELL_W
const fretCentre = fret => fretX(fret) + CELL_W / 2

export const FretboardInput = ({ instrument, onSelect }) => {
  const stringCount = instrument.strings.length
  const boardH = stringCount * CELL_H
  const frets = Array.from({ length: FRETS }, (_, i) => i + 1)
  const strings = Array.from({ length: stringCount }, (_, i) => i)
  // Low strings are drawn thicker than high strings.
  const stringWidth = s => 3.6 - (2.6 * s) / (stringCount - 1)

  return (
    <Svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${BOARD_W + NUT_W} ${boardH + LABEL_H}`}>
      <rect width={BOARD_W} height={boardH} fill={instrument.neck.board} />
      <rect x={BOARD_W} width={NUT_W} height={boardH} fill="#f4ead8" />
      <path
        stroke={instrument.neck.fret}
        strokeWidth="2"
        d={frets.map(f => `M${fretX(f) + 1} 0v${boardH}`).join('')}
      />
      {[3, 5, 7, 9].map(f => (
        <circle key={f} cx={fretCentre(f)} cy={boardH / 2} r="3.5" fill="#fff" />
      ))}
      <circle cx={fretCentre(12)} cy={boardH / 2 - CELL_H} r="3.5" fill="#fff" />
      <circle cx={fretCentre(12)} cy={boardH / 2 + CELL_H} r="3.5" fill="#fff" />
      {strings.map(s => (
        <path
          key={s}
          stroke="#000"
          strokeWidth={stringWidth(s)}
          d={`M0 ${s * CELL_H + CELL_H / 2}h${BOARD_W + NUT_W}`}
        />
      ))}
      {[3, 5, 7, 9, 12].map(f => (
        <text
          key={f}
          x={fretCentre(f)}
          y={boardH + 12}
          textAnchor="middle"
          fontFamily="'Bungee', cursive"
          fontSize="9"
          fill="#8e8e93"
        >
          {f}
        </text>
      ))}
      {strings.map(s =>
        frets.map(f => (
          <Cell
            key={`${s}-${f}`}
            x={fretX(f)}
            y={s * CELL_H}
            width={CELL_W}
            height={CELL_H}
            onClick={() => onSelect(s * FRETS + (f - 1))}
          />
        ))
      )}
    </Svg>
  )
}

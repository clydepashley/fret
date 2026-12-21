import React from 'react'
import styled from 'styled-components'
import { Staff } from './Staff'

const Row = styled.div`
  display: flex;
  justify-content: center;
  padding: calc(var(--u) * 2) 0;
`

const Card = styled.button`
  appearance: none;
  border: none;
  border-radius: calc(var(--u) * 3);
  background-color: #fff8ec;
  margin: 0 calc(var(--u) * 1);
  padding: 0;
  width: calc(var(--u) * 22);
  cursor: pointer;
  line-height: 0;

  :hover {
    transform: translateY(-3px);
    box-shadow: 0 6px burlywood;
  }

  :active {
    transform: translateY(1px);
    box-shadow: 0 2px burlywood;
  }
`

// Pick the right note from a few staves. `choices` are written MIDI pitches.
export const StaffChoices = ({ clef, choices, onSelect }) => (
  <Row>
    {choices.map(midi => (
      <Card key={midi} onClick={() => onSelect(midi)}>
        <Staff clef={clef} midi={midi} />
      </Card>
    ))}
  </Row>
)

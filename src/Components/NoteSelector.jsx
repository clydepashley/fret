import React from 'react'
import styled from 'styled-components'
import { NoteButton } from './NoteButton'

const StyledContainer = styled.div`
  padding: calc(var(--u) * 5);
`

// Only need base note number, as it repeats every 12
export const NoteSelector = ({onSelectNote}) => {

  return (
    <StyledContainer>
      <NoteButton title="C" baseMidiNoteNumber={0} onClick={() => onSelectNote(0)}/>
      <NoteButton title="C#" baseMidiNoteNumber={1} onClick={() => onSelectNote(1)}/>
      <NoteButton title="D" baseMidiNoteNumber={2} onClick={() => onSelectNote(2)}/>
      <NoteButton title="D#" baseMidiNoteNumber={3} onClick={() => onSelectNote(3)}/>
      <NoteButton title="E" baseMidiNoteNumber={4} onClick={() => onSelectNote(4)}/>
      <NoteButton title="F" baseMidiNoteNumber={5} onClick={() => onSelectNote(5)}/>
      <NoteButton title="F#" baseMidiNoteNumber={6} onClick={() => onSelectNote(6)}/>
      <NoteButton title="G" baseMidiNoteNumber={7} onClick={() => onSelectNote(7)}/>
      <NoteButton title="G#" baseMidiNoteNumber={8} onClick={() => onSelectNote(8)}/>
      <NoteButton title="A" baseMidiNoteNumber={9} onClick={() => onSelectNote(9)}/>
      <NoteButton title="A#" baseMidiNoteNumber={10} onClick={() => onSelectNote(10)}/>
      <NoteButton title="B" baseMidiNoteNumber={11} onClick={() => onSelectNote(11)}/>
    </StyledContainer>
  )
}
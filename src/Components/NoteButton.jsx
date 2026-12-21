import React from 'react'
import styled from 'styled-components'

const StyledButton = styled.button`
  font-family: 'Bungee',cursive;
  font-size: calc(var(--u) * 5.3);
  color: darkred;
  margin-bottom: 0;
  appearance: none;
  border-radius: calc(var(--u) * 4);
  background-color: burlywood;
  border: none;
  margin: calc(var(--u) * 2.6);
  padding: 0;
  cursor: pointer;
  width: calc(var(--u) * 16);
  height: calc(var(--u) * 11.7);
  z-index: 1;

  :hover {
    transform: translateY(-3px);
    box-shadow: 0 6px darkred;
  }

  :active {
    transform: translateY(1px);
    box-shadow: 0 2px darkred;
  }
`


// Only need base note number, as it repeats every 12
export const NoteButton = ({ title, baseMidiNoteNumber, onClick }) => (
  <StyledButton onClick={() => onClick(baseMidiNoteNumber)}>{title}</StyledButton>
)
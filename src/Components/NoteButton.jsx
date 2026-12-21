import React from 'react'
import styled from 'styled-components'

const StyledButton = styled.button`
  font-family: 'Bungee',cursive;
  font-size: 20px;
  color: darkred;
  margin-bottom: 0;
  appearance: none;
  border-radius: 15px;
  background-color: burlywood;
  border: none;
  margin: 10px;
  width: 60px;
  height: 44px;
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
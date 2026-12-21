import React from 'react'
import styled from 'styled-components'

const StyledBtn = styled.button`
  display: block;
  font-family: 'Bungee',cursive;
  font-size: calc(var(--u) * 9);
  color: white;
  appearance: none;
  border-radius: calc(var(--u) * 100);
  background-color: #80d19e;
  border: none;
  /* Pulled up over the character in the stacked layout. */
  margin: var(--start-pull, 0px) auto 0;
  padding: calc(var(--u) * 1) calc(var(--u) * 11);
  position: relative;
  cursor: pointer;
`

export const StyledButton = ({ title, onClick }) => (
  <StyledBtn onClick={() => onClick()}>
    {title}
  </StyledBtn>
)


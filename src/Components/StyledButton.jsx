import React from 'react'
import styled from 'styled-components'

const StyledBtn = styled.button`
  display: block;
  font-family: 'Bungee',cursive;
  font-size: 32px;
  font-size: 9vw;
  color: white;
  appearance: none;
  border-radius: 100vw;
  background-color: #80d19e;
  border: none;
  margin: -23% auto 0;
  padding: 1vw 11vw;
  z-index: 2;
`

export const StyledButton = ({ title, onClick }) => (
  <StyledBtn onClick={() => onClick()}>
    {title}
  </StyledBtn>
)


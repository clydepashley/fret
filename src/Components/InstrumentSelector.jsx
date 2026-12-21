import React from 'react'
import styled from 'styled-components'

const Row = styled.div`
  display: flex;
  justify-content: center;
  margin: 4vw 0 0;
`

const Option = styled.button`
  font-family: 'Bungee', cursive;
  font-size: 20px;
  font-size: 4.5vw;
  appearance: none;
  border: none;
  border-radius: 100vw;
  margin: 0 1.5vw;
  padding: 1vw 5vw;
  cursor: pointer;
  color: ${props => (props.selected ? 'white' : '#8e8e93')};
  background-color: ${props => (props.selected ? '#e88885' : 'transparent')};
  box-shadow: ${props => (props.selected ? 'none' : 'inset 0 0 0 0.5vw #c9c9cd')};
`

export const InstrumentSelector = ({ options, selectedId, onSelect }) => (
  <Row>
    {options.map(option => (
      <Option
        key={option.id}
        selected={option.id === selectedId}
        aria-pressed={option.id === selectedId}
        onClick={() => onSelect(option.id)}
      >
        {option.label}
      </Option>
    ))}
  </Row>
)

import React from 'react'
import styled from 'styled-components'

const Group = styled.div`
  margin: 3vw 0 0;
  text-align: center;
`

const Caption = styled.p`
  font-family: 'Bungee', cursive;
  font-size: 12px;
  font-size: 2.8vw;
  color: #b0b0b5;
  margin: 0 0 1vw;
`

const Row = styled.div`
  display: flex;
  justify-content: center;
`

const Option = styled.button`
  font-family: 'Bungee', cursive;
  font-size: 16px;
  font-size: 3.8vw;
  appearance: none;
  border: none;
  border-radius: 100vw;
  margin: 0 1vw;
  padding: 1vw 4vw;
  cursor: pointer;
  color: ${props => (props.selected ? 'white' : '#8e8e93')};
  background-color: ${props => (props.selected ? '#e88885' : 'transparent')};
  box-shadow: ${props => (props.selected ? 'none' : 'inset 0 0 0 0.4vw #c9c9cd')};
`

export const OptionSelector = ({ caption, options, selectedId, onSelect }) => (
  <Group>
    <Caption>{caption}</Caption>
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
  </Group>
)

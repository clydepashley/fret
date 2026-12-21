import React from 'react'
import styled from 'styled-components'

const Group = styled.div`
  margin: calc(var(--u) * 3) 0 0;
  text-align: center;
`

const Caption = styled.p`
  font-family: 'Bungee', cursive;
  font-size: calc(var(--u) * 2.8);
  color: #b0b0b5;
  margin: 0 0 calc(var(--u) * 1);
`

const Row = styled.div`
  display: flex;
  justify-content: center;
`

const Option = styled.button`
  font-family: 'Bungee', cursive;
  font-size: calc(var(--u) * 3.8);
  appearance: none;
  border: none;
  border-radius: calc(var(--u) * 100);
  margin: 0 calc(var(--u) * 1);
  padding: calc(var(--u) * 1) calc(var(--u) * 4);
  cursor: pointer;
  color: ${props => (props.selected ? 'white' : '#8e8e93')};
  background-color: ${props => (props.selected ? '#e88885' : 'transparent')};
  box-shadow: ${props => (props.selected ? 'none' : 'inset 0 0 0 calc(var(--u) * 0.4) #c9c9cd')};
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

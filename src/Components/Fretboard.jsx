import React from 'react'
import styled from 'styled-components'
import { Bass } from './Bass'
import { Fingers } from './Fingers'

const StyledContainer = styled.div`
width:100%;
position:relative;
margin-bottom: 30px;
`

export default class Fretboard extends React.Component {

  render() {
    const note = noteMapping[this.props.note]
    return (
      <StyledContainer>
        <Bass />
        <Fingers
          top={note.top}
          right={note.right}
        />
      </StyledContainer>
    )
  }
}

const noteMapping = [
  { right: '12%', top: '47%' },
  { right: '21.5%', top: '47%' },
  { right: '30%', top: '47%' },
  { right: '38%', top: '47%' },
  { right: '45.5%', top: '47%' },
  { right: '52.5%', top: '47%' },
  { right: '59%', top: '47%' },
  { right: '65%', top: '47%' },
  { right: '71%', top: '47%' },
  { right: '77%', top: '47%' },
  { right: '82%', top: '47%' },
  { right: '87%', top: '47%' },

  { right: '12%', top: '55%' },
  { right: '21.5%', top: '55%' },
  { right: '30%', top: '55%' },
  { right: '38%', top: '55%' },
  { right: '45.5%', top: '55%' },
  { right: '52.5%', top: '55%' },
  { right: '59%', top: '55%' },
  { right: '65%', top: '55%' },
  { right: '71%', top: '55%' },
  { right: '77%', top: '55%' },
  { right: '82%', top: '55%' },
  { right: '87%', top: '55%' },

  { right: '12%', top: '63%' },
  { right: '21.5%', top: '63%' },
  { right: '30%', top: '63%' },
  { right: '38%', top: '63%' },
  { right: '45.5%', top: '63%' },
  { right: '52.5%', top: '63%' },
  { right: '59%', top: '63%' },
  { right: '65%', top: '63%' },
  { right: '71%', top: '63%' },
  { right: '77%', top: '63%' },
  { right: '82%', top: '63%' },
  { right: '87%', top: '63%' },

  { right: '12%', top: '70%' },
  { right: '21.5%', top: '70%' },
  { right: '30%', top: '70%' },
  { right: '38%', top: '70%' },
  { right: '45.5%', top: '70%' },
  { right: '52.5%', top: '70%' },
  { right: '59%', top: '70%' },
  { right: '65%', top: '70%' },
  { right: '71%', top: '70%' },
  { right: '77%', top: '70%' },
  { right: '82%', top: '70%' },
  { right: '87%', top: '70%' },
]





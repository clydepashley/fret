// Icon
import React from 'react'
import styled from 'styled-components'
import Hand from './HandCSS'
import Body from './BodyCSS'
import Bass from './BassCSS'
import Guitar from './GuitarCSS'
import { FRETS, instruments } from '../Instruments'
import RightArm from './RightArmCSS'

const animTime = '600ms'
const quickAnimTime = '600ms'

const StyledHand = styled.div`
  position: absolute;
  overflow: visible;
  height: auto;
  width: 5.5%;
  right: ${props => props.focus ? props.position.right : '33.5%'};
  top: ${props => props.focus ? props.position.top : '72%'};
  transition: top ${animTime} ease-in-out, right ${animTime} ease-in-out, transform ${animTime} ease-in-out;;
  transform: ${props => props.focus ? `scale(2.5,2.5)` : 'rotate(-7deg) translate(0, -27%)'};
`

const StyledBass = styled.div`
  position: absolute;
  overflow: visible;
  height: auto;
  width: 72%;
  left: 20%;
  top: 50%;
  transition: transform ${animTime} ease-in-out;
  transform: ${props => props.focus ? 'scale(3,3) translate(-22%,4%)' : 'rotate(-14deg)'};
`

const StyledBody = styled.div`
  position: absolute;
  overflow: visible;
  opacity: ${props => props.focus ? 0 : 1};
  height: auto;
  width: 50%;
  right: 20%;
  top: 0;
  transition: transform ${animTime} ease-in-out, opacity ${quickAnimTime} ease-in-out;
  transform: ${props => props.focus ? 'scale(2,2) translate(-40%,-24%)' : ''};
`

const StyledRightArm = styled.div`
  position: absolute;
  overflow: visible;
  height: auto;
  width: 14%;
  left: 30%;
  top: 49.2%;
  transition: transform ${animTime} ease-in-out;
  transform: ${props => props.focus ? 'scale(3,3) translate(-270%,-20%)' : ''};
`

// const StyledLeftArm = styled.div`
//   position: absolute;
//   overflow: visible;
//   opacity: ${props => props.focus ? 0 : 1};
//   height: auto;
//   width: 16%;
//   left: 63%;
//   top: 74.2%;
//   transition: opacity ${animTime} ease-in-out, transform ${animTime} ease-in-out;
//   transform: ${props => props.focus ? 'scale(2,2) translate(-73%,-23%) rotate(-29deg)' : ' translate(0, 0) rotate(-17deg)'};
// `

const StyledContainer = styled.div`
  height:calc(var(--u) * 50);
  position:relative;
  margin: calc(var(--u) * 20) auto calc(var(--u) * 20);
  z-index: -1;
`

// <TemplateCharacter/>

export default ({ note, instrument = instruments.bass }) => {
  const focus = note !== null
  const position = focus
    ? {
        right: fretRights[note % FRETS],
        top: instrument.stringTops[Math.floor(note / FRETS)],
      }
    : null
  const Instrument = instrument.id === 'guitar' ? Guitar : Bass

  return (
    <div className="handle">
      <StyledContainer focus={focus}>
        <StyledBody focus={focus}>
          <Body />
        </StyledBody>
        {/* <StyledLeftArm focus={focus}>
          <LeftArm />
        </StyledLeftArm> */}
        <StyledBass focus={focus}>
          <Instrument />
        </StyledBass>
        <StyledRightArm focus={focus}>
          <RightArm />
        </StyledRightArm>
        <StyledHand focus={focus} position={position}>
          <Hand />
        </StyledHand>
      </StyledContainer>
    </div>
  )
}

// Hand position for frets 1 to 12 when zoomed in on the neck.
const fretRights = [
  '18.5%', '27.5%', '35.5%', '44%', '51%', '58%',
  '64.5%', '71%', '76.5%', '82%', '87%', '92%',
]

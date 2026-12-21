// Icon
import React from 'react'
import styled from 'styled-components'
import Hand from './HandCSS'
import Body from './BodyCSS'
import Bass from './BassCSS'
import RightArm from './RightArmCSS'

const animTime = '600ms'
const quickAnimTime = '600ms'

const StyledHand = styled.div`
  position: absolute;
  overflow: visible;
  height: auto;
  width: 5.5%;
  right: ${props => props.focus ? noteTranslations[props.note].right : '33.5%'};
  top: ${props => props.focus ? noteTranslations[props.note].top : '72%'};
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
  height:50vw;
  position:relative;
  margin: 20vw auto 20vw;
  z-index: -1;
`

// <TemplateCharacter/>

export default ({ note }) => {
  let focus = note !== null
  //focus = true
  console.log('note', note)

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
          <Bass />
        </StyledBass>
        <StyledRightArm focus={focus}>
          <RightArm />
        </StyledRightArm>
        <StyledHand focus={focus} note={note}>
          <Hand />
        </StyledHand>
      </StyledContainer>
    </div>
  )
}

const noteTranslations = [
  { right: '18.5%', top: '84%' },
  { right: '27.5%', top: '84%' },
  { right: '35.5%', top: '84%' },
  { right: '44%', top: '84%' },
  { right: '51%', top: '84%' },
  { right: '58%', top: '84%' },
  { right: '64.5%', top: '84%' },
  { right: '71%', top: '84%' },
  { right: '76.5%', top: '84%' },
  { right: '82%', top: '84%' },
  { right: '87%', top: '84%' },
  { right: '92%', top: '84%' },

  { right: '18.5%', top: '89%' },
  { right: '27.5%', top: '89%' },
  { right: '35.5%', top: '89%' },
  { right: '44%', top: '89%' },
  { right: '51%', top: '89%' },
  { right: '58%', top: '89%' },
  { right: '64.5%', top: '89%' },
  { right: '71%', top: '89%' },
  { right: '76.5%', top: '89%' },
  { right: '82%', top: '89%' },
  { right: '87%', top: '89%' },
  { right: '92%', top: '89%' },

  { right: '18.5%', top: '96%' },
  { right: '27.5%', top: '96%' },
  { right: '35.5%', top: '96%' },
  { right: '44%', top: '96%' },
  { right: '51%', top: '96%' },
  { right: '58%', top: '96%' },
  { right: '64.5%', top: '96%' },
  { right: '71%', top: '96%' },
  { right: '76.5%', top: '96%' },
  { right: '82%', top: '96%' },
  { right: '87%', top: '96%' },
  { right: '92%', top: '96%' },

  { right: '18.5%', top: '102%' },
  { right: '27.5%', top: '102%' },
  { right: '35.5%', top: '102%' },
  { right: '44%', top: '102%' },
  { right: '51%', top: '102%' },
  { right: '58%', top: '102%' },
  { right: '64.5%', top: '102%' },
  { right: '71%', top: '102%' },
  { right: '76.5%', top: '102%' },
  { right: '82%', top: '102%' },
  { right: '87%', top: '102%' },
  { right: '92%', top: '102%' },
]
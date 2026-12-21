// Icon
import React from 'react'
import styled from 'styled-components'
import { version } from 'punycode';

const StyledSvg = styled.svg`
  width: 100%;
  margin: 60px auto;
  height: auto;
  right: ${props => props.right};
  top: ${props => props.top};
  transition: top 1s ease-in-out;
  transition: right 1s ease-in-out;
  transition: transform 300ms ease-in-out;
  /*max-width: 700px;*/
  overflow: visible;
`

const StyledG = styled.g`
  transition: transform 300ms ease-in-out;
`

const StyledCircle = styled.circle`
  transition: transform 300ms ease-in-out;
`

export default ({ note }) => {
  const focus = note !== null

  return (
    <StyledSvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 389.99 302.27">
      <StyledG transform={`scale(${focus ? 2.3 : 1}) translate(${focus ? '-180 -150' : '0 0'})`}>
        <path fill="#5b748c" fillRule="evenodd" d="M131.26 129.56s-35 1-56.5 2.5-23.5 19-17.5 26 77.5 23 77.5 23z" />
        <path fill="#7da9b4" fillRule="evenodd" d="M193.33.06c30-1.5 35.5 27 37.5 40.5 4.86 32.78 1.5 61.5 23 60 13-.91 33.5 11.5 33.5 42v117h-146s-16-188.5-18-219 20.5-37 33-38 6-.95 37-2.5z" />
        <circle cx="142.83" cy="120.06" r="4.5" fill="#abd1ce" />
        <circle cx="216.83" cy="107.06" r="4.5" fill="#abd1ce" />
        <path fill="#79637b" fillRule="evenodd" d="M142.33 118.66a2 2 0 0 1 2.1 1.89l2.25 43a2 2 0 1 1-4 .2l-2.25-42.94a2 2 0 0 1 1.9-2.1zM216.33 105.66a2 2 0 0 1 2.1 1.89l2.25 43a2 2 0 1 1-4 .2l-2.25-42.94a2 2 0 0 1 1.9-2.1z" />
        <path fill="#8ab6bd" fillRule="evenodd" d="M257.65 99.94a21.34 21.34 0 0 1 27.33 12.74l37.06 101.82a21.33 21.33 0 0 1-40.08 14.59L244.9 127.27a21.34 21.34 0 0 1 12.75-27.33z" />
        <path fill="#8ab6bd" fillRule="evenodd" d="M318.04 231.89a16.54 16.54 0 0 1-21 10.25l-52.05-17.92a16.54 16.54 0 1 1 10.77-31.28l52.04 17.92a16.55 16.55 0 0 1 10.25 21z" />
        <StyledG transform={`rotate(${focus ? '0' : '-15'} 50 100)`}>
          <path id="path-8" d="M344.47,247.39l34.49-.6c9.5-.17,12.31-11.22,12.23-15.72s-3.25-14.44-13.75-14.26-33.5.08-33.5.08Z" transform="translate(-1.2 0)" fill="#f4b59e" fillRule="evenodd" />
          <path id="path-9" d="M353.15,234.22l24-.42a3,3,0,1,1,.11,6l-24,.42a3,3,0,1,1-.1-6Z" transform="translate(-1.2 0)" fill="#c65d53" fillRule="evenodd" />
          <path id="path-10" d="M353.15,222.44l24-.42a3,3,0,1,1,.11,6l-24,.41a3,3,0,1,1-.1-6Z" transform="translate(-1.2 0)" fill="#c65d53" fillRule="evenodd" />
          <path id="path-11" d="M147.74,176.67a59.06,59.06,0,0,1,15.94,1.86c9.54,2.28,32.72,7.25,33,51.25s-22,56-30.51,57.09-15,1.89-15,1.89Z" transform="translate(-1.2 0)" fill="#bb6964" fillRule="evenodd" />
          <path id="path-12" d="M1.42,237.33c-2.51-29,16.71-73.8,49.71-74.38S103,183.55,118,183.29s16.88-7.3,33.39-6.59,33.2,10.93,33.93,52.92-17,59.8-35,59.12-16.1-5.72-30.1-5.48S84.06,301.9,54.56,301.91,3.93,266.29,1.42,237.33Z" transform="translate(-1.2 0)" fill="#eea28e" fillRule="evenodd" />
          <circle id="ellipse-13" cx="123" cy="231.73" r="20" fill="#4f2840" />
          <path id="path-14" d="M48.23,204.73a3.51,3.51,0,0,1,3.56,3.44l.82,47a3.5,3.5,0,1,1-7,.12l-.82-47a3.51,3.51,0,0,1,3.44-3.57Z" transform="translate(-1.2 0)" fill="#591929" fillRule="evenodd" />
          <path id="path-15" d="M167,222.52l.36,19h178l-.33-19Z" transform="translate(-1.2 0)" fill="#aa99a5" fillRule="evenodd" />
          <g id="Frets">
            <line x1="326.91" y1="222.52" x2="326.91" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="343.87" y1="222.52" x2="343.87" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="310.78" y1="222.52" x2="310.78" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="295.73" y1="222.52" x2="295.73" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="281.44" y1="222.52" x2="281.44" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="268.23" y1="222.52" x2="268.23" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="255.79" y1="222.52" x2="255.79" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="243.61" y1="222.52" x2="243.61" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="232.59" y1="222.52" x2="232.59" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="222.15" y1="222.52" x2="222.15" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="212.01" y1="222.52" x2="212.01" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="202.48" y1="222.52" x2="202.48" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="193.88" y1="222.52" x2="193.88" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="185.74" y1="222.52" x2="185.74" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
            <line x1="177.75" y1="222.52" x2="177.75" y2="241.51" fill="#eea28e" stroke="#724a40" strokeMiterlimit={10} />
          </g>
          <g id="Strings">
            <line x1="47.5" y1="239.51" x2="344.17" y2="239.51" fill="#eea28e" stroke="#000" strokeMiterlimit="10" />
            <line x1="47.5" y1="224.52" x2="344.17" y2="224.52" fill="#eea28e" stroke="#000" strokeMiterlimit="10" />
            <line x1="47.5" y1="229.52" x2="344.17" y2="229.52" fill="#eea28e" stroke="#000" strokeMiterlimit="10" />
            <line x1="47.5" y1="234.51" x2="344.17" y2="234.51" fill="#eea28e" stroke="#000" strokeMiterlimit="10" />
          </g>
          <g id="FretMarkers">
            <circle cx="274.61" cy="232.02" r="0.99" fill="#fff" />
            <circle cx="302.94" cy="232.02" r="0.99" fill="#fff" />
            <circle cx="249.14" cy="232.02" r="0.99" fill="#fff" />
            <circle cx="226.67" cy="232.02" r="0.99" fill="#fff" />
            <circle cx="198.57" cy="237.12" r="0.99" fill="#fff" />
            <circle cx="198.57" cy="226.91" r="0.99" fill="#fff" />
          </g>
        </StyledG>
        <path fill="#7da9b4" fillRule="evenodd" d="M82.32 134.13a18.74 18.74 0 0 0-9.52-2.57 18.27 18.27 0 0 0-18.48 18.05 17.92 17.92 0 0 0 7.78 14.72l41.34 22.33a14.78 14.78 0 0 0 7.29 1.91 14.43 14.43 0 0 0 14.59-14.25 14.08 14.08 0 0 0-4.74-10.51c-.96-.88-38.26-29.68-38.26-29.68z" />
        <path fill="#d48e8e" fillRule="evenodd" d="M199.39 105.58s-3-51-4.5-61.5-11.5-19-20-18.5-23.5 2-32 2.5-11 9-10.5 14.5 5.5 54 6 58.5 4.5 10 10 9.5 51-5 51-5z" />
        <path fill="#e88885" fillRule="evenodd" d="M125.5 171.28c-3-17-33.23-12.31-31.61 2.12 1.67 14.83 2.39 30.08 4.26 45.49 1.79 14.7 8.59 10.8 8.65 6.77 1 11.9 9.53 11.9 8.91 1.26 2.12 11.64 8.62 9.64 8.13-.38 2 6.52 8.49 6.52 7.49-3s-2.73-34.32-5.83-52.26z" />
        <path fill="#402a42" fillRule="evenodd" d="M172.86 24.58a20.91 20.91 0 0 1 21.5 18c1 9 1 10.5 1 10.5l-5 .5-7.5-9.5 1.5 9-28.5 2-6.5-10.5.5 11.5-16.5 1.5s-.5-8-1-16.5a13 13 0 0 1 12-14c6-.5 16.5-2 28.5-2.5z" />
        <StyledG id="LeftHand" transform={`translate( ${note ? noteTranslations[note] : '0 0'})`}>
          <StyledCircle cx="232.45" cy="171.31" r="3.55" fill="#e88885" transform={`translate(${focus ? '4.5 9.5' : '0 0'})`} />
          <StyledCircle cx="213.56" cy="181.22" r="3.55" fill="#e88885" transform={`translate(${focus ? '9 19' : '0 0'})`} />
          <StyledCircle cx="219.15" cy="176.41" r="3.55" fill="#e88885" transform={`translate(${focus ? '9 19' : '0 0'})`} />
          <StyledCircle cx="225.17" cy="172.5" r="3.55" fill="#e88885" transform={`translate(${focus ? '9 19' : '0 0'})`} />
          <circle cx="237.01" cy="206.3" r="14.2" fill="#e88885" />
        </StyledG>
      </StyledG>
    </StyledSvg>
  )
}

// <rect x="237.16" y="169.74" width="7.1" height="33.42" transform="translate(-57.45 119.22) rotate(-25)" fill="#e88885" />
// <rect x="230.19" y="170.31" width="7.1" height="35.97" style={{ transformOrigin: "50% 50%" }} transform="translate(-58.89 116.45) rotate(-25) scale(1 0.5)" fill="#e88885" />
// <rect x="224.08" y="174.79" width="7.1" height="34.42" transform="translate(-61.03 114.21) rotate(-25)" fill="#e88885" />
// <rect x="218.07" y="179.7" width="7.1" height="32.42" transform="translate(-63.24 112.04) rotate(-25)" fill="#e88885" />



const noteTranslations = [
  '95 44',
  '79 44',
  '63 44',
  '49 44',
  '37 44',
  '24 44',
  '12 44',
  '0 44',
  '-10 44',
  '-20 44',
  '-30 44',
  '-39 44',

  '95 48.5',
  '79 48.5',
  '63 48.5',
  '49 48.5',
  '37 48.5',
  '24 48.5',
  '12 48.5',
  '0 48.5',
  '-10 48.5',
  '-20 48.5',
  '-30 48.5',
  '-39 48.5',

  '95 53.5',
  '79 53.5',
  '63 53.5',
  '49 53.5',
  '37 53.5',
  '24 53.5',
  '12 53.5',
  '0 53.5',
  '-10 53.5',
  '-20 53.5',
  '-30 53.5',
  '-39 53.5',

  '95 58.5',
  '79 58.5',
  '63 58.5',
  '49 58.5',
  '37 58.5',
  '24 58.5',
  '12 58.5',
  '0 58.5',
  '-10 58.5',
  '-20 58.5',
  '-30 58.5',
  '-39 58.5',
  
]

// const noteTranslations = [
//   '100 100',
//   { right: '21.5%', top: '47%' },
//   { right: '30%', top: '47%' },
//   { right: '38%', top: '47%' },
//   { right: '45.5%', top: '47%' },
//   { right: '52.5%', top: '47%' },
//   { right: '59%', top: '47%' },
//   { right: '65%', top: '47%' },
//   { right: '71%', top: '47%' },
//   { right: '77%', top: '47%' },
//   { right: '82%', top: '47%' },
//   { right: '87%', top: '47%' },

//   { right: '12%', top: '55%' },
//   { right: '21.5%', top: '55%' },
//   { right: '30%', top: '55%' },
//   { right: '38%', top: '55%' },
//   { right: '45.5%', top: '55%' },
//   { right: '52.5%', top: '55%' },
//   { right: '59%', top: '55%' },
//   { right: '65%', top: '55%' },
//   { right: '71%', top: '55%' },
//   { right: '77%', top: '55%' },
//   { right: '82%', top: '55%' },
//   { right: '87%', top: '55%' },

//   { right: '12%', top: '63%' },
//   { right: '21.5%', top: '63%' },
//   { right: '30%', top: '63%' },
//   { right: '38%', top: '63%' },
//   { right: '45.5%', top: '63%' },
//   { right: '52.5%', top: '63%' },
//   { right: '59%', top: '63%' },
//   { right: '65%', top: '63%' },
//   { right: '71%', top: '63%' },
//   { right: '77%', top: '63%' },
//   { right: '82%', top: '63%' },
//   { right: '87%', top: '63%' },

//   { right: '12%', top: '70%' },
//   { right: '21.5%', top: '70%' },
//   { right: '30%', top: '70%' },
//   { right: '38%', top: '70%' },
//   { right: '45.5%', top: '70%' },
//   { right: '52.5%', top: '70%' },
//   { right: '59%', top: '70%' },
//   { right: '65%', top: '70%' },
//   { right: '71%', top: '70%' },
//   { right: '77%', top: '70%' },
//   { right: '82%', top: '70%' },
//   { right: '87%', top: '70%' },
// ]
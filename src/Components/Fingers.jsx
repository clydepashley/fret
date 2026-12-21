// Icon
import React from 'react'
import styled from 'styled-components'

const StyledSvg = styled.svg`
  width: 34%;
  height: auto;
  position: absolute;
  right: ${props => props.right};
  top: ${props => props.top};
  transition: top 1s ease-out, right 1s ease-out;
`

export const Fingers = ({ top, right }) => (
    <StyledSvg top={top} right={right} viewBox="50 0 203 208" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="249" height="169">
      <defs>
        <path id="aa" fillRule="evenodd" d="M23 0h7.27c12.7 0 23 10.3 23 23v118c0 12.7-10.3 23-23 23H23c-12.7 0-23-10.3-23-23V23C0 10.3 10.3 0 23 0z" />
        <path id="ba" fillRule="evenodd" d="M91.33 82h7.27c12.7 0 23 10.3 23 23v41c0 12.7-10.3 23-23 23h-7.27c-12.7 0-23-10.3-23-23v-41c0-12.7 10.3-23 23-23z" />
        <path id="ca" fillRule="evenodd" d="M155.03 72h7.27c12.7 0 23 10.3 23 23v51c0 12.7-10.3 23-23 23h-7.27c-12.7 0-23-10.3-23-23V95c0-12.7 10.3-23 23-23z" />
        <path id="da" fillRule="evenodd" d="M218.73 104H226c12.7 0 23 10.3 23 23v14c0 12.7-10.3 23-23 23h-7.27c-12.7 0-23-10.3-23-23v-14c0-12.7 10.3-23 23-23z" />
      </defs>
      <use fill="#F78282" transform="matrix(-1 0 0 1 249 0)" xlinkHref="#aa" />
      <use fill="#F78282" transform="matrix(-1 0 0 1 249 0)" xlinkHref="#ba" />
      <use fill="#F78282" transform="matrix(-1 0 0 1 249 0)" xlinkHref="#ca" />
      <use fill="#F78282" transform="matrix(-1 0 0 1 249 0)" xlinkHref="#da" />
    </StyledSvg>
)

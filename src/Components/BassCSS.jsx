// Icon
import React from 'react'
import styled from 'styled-components'

const StyledSvg = styled.svg`
  width: 72%;
  margin: 60px auto;
  height: auto;
  left: 20%;
  top: 18%;
  transition: top 1s ease-in-out;
  transition: right 1s ease-in-out;
  transition: transform 300ms ease-in-out;
  /*max-width: 700px;*/
  overflow: visible;
  position: absolute;
`

// const StyledG = styled.g`
//   transition: transform 300ms ease-in-out;
// `

// const StyledCircle = styled.circle`
//   transition: transform 300ms ease-in-out;
// `

export default ({ note }) => {
  const focus = note !== null

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 389.99 138.97">
      <g data-name="bass">
        <path fill="#f4b59e" fillRule="evenodd" d="M343.27 84.45l34.49-.6c9.5-.17 12.31-11.22 12.23-15.72s-3.25-14.44-13.75-14.26-33.51.08-33.51.08z" />
        <path fill="#c65d53" fillRule="evenodd" d="M352 71.28l24-.42a3 3 0 1 1 .11 6l-24 .42a3 3 0 0 1-.1-6zM352 59.5l24-.42a3 3 0 1 1 .11 6l-24 .42a3 3 0 0 1-.1-6z" />
        <path fill="#bb6964" fillRule="evenodd" d="M146.54 13.73a59.06 59.06 0 0 1 15.94 1.86c9.54 2.28 32.72 7.25 33 51.25s-22 56-30.51 57.1-15 1.88-15 1.88z" />
        <path fill="#eea28e" fillRule="evenodd" d="M.22 74.39C-2.29 45.43 16.93.59 49.93 0s51.87 20.6 66.86 20.34 16.88-7.3 33.39-6.59 33.2 10.93 33.93 52.92-17 59.81-35 59.12-16.1-5.72-30.1-5.48S82.86 139 53.35 139 2.72 103.35.22 74.39z" />
        <circle cx="123" cy="68.79" r="20" fill="#4f2840" />
        <path fill="#591929" fillRule="evenodd" d="M47 41.8a3.5 3.5 0 0 1 3.56 3.43l.82 47a3.5 3.5 0 1 1-7 .12l-.82-47A3.49 3.49 0 0 1 47 41.8z" />
        <path fill="#aa99a5" fillRule="evenodd" d="M165.82 59l.36 19h178l-.33-19z" />
        <path fill="#eea28e" stroke="#724a40" strokeMiterlimit="10" d="M326.91 59.35v18.99M343.87 59.35v18.99M310.78 59.35v18.99M295.73 59.35v18.99M281.44 59.35v18.99M268.23 59.35v18.99M255.79 59.35v18.99M243.61 59.35v18.99M232.59 59.35v18.99M222.15 59.35v18.99M212.01 59.35v18.99M202.48 59.35v18.99M193.88 59.35v18.99M185.74 59.35v18.99M177.75 59.35v18.99" />
        {/* Low strings (top) are drawn thicker than high strings (bottom). */}
        <path stroke="#000" strokeWidth="2" d="M47.5 61.99h296.67" />
        <path stroke="#000" strokeWidth="1.55" d="M47.5 66.99h296.67" />
        <path stroke="#000" strokeWidth="1.1" d="M47.5 71.99h296.67" />
        <path stroke="#000" strokeWidth="0.7" d="M47.5 76.98h296.67" />
        <circle cx="274.61" cy="69.49" r=".99" fill="#fff" />
        <circle cx="302.94" cy="69.49" r=".99" fill="#fff" />
        <circle cx="249.14" cy="69.49" r=".99" fill="#fff" />
        <circle cx="226.67" cy="69.49" r=".99" fill="#fff" />
        <circle cx="198.57" cy="74.59" r=".99" fill="#fff" />
        <circle cx="198.57" cy="64.38" r=".99" fill="#fff" />
      </g>
    </svg>
  )
}




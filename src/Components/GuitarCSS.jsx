import React from 'react'

// Classical guitar. Shares the bass's viewBox and fret positions so the same
// hand placement works for both instruments.
const fretXs = [
  326.91, 310.78, 295.73, 281.44, 268.23, 255.79, 243.61, 232.59, 222.15,
  212.01, 202.48, 193.88, 185.74, 177.75, 170.2, 163.1, 156.4, 150.1,
]
const stringYs = [56.5, 61.5, 66.5, 71.5, 76.5, 81.5]
// Low strings (top) are drawn thicker than high strings (bottom).
const stringWidths = [1.9, 1.55, 1.2, 0.85, 0.65, 0.45]

export default () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 389.99 138.97">
    <g data-name="guitar">
      <rect x="343.5" y="51" width="44" height="36" rx="6" fill="#c98a4b" />
      <rect x="351" y="58" width="28" height="6" rx="3" fill="#7a4a2f" />
      <rect x="351" y="74" width="28" height="6" rx="3" fill="#7a4a2f" />
      {[356, 366, 376].map(x => (
        <React.Fragment key={x}>
          <circle cx={x} cy="48.5" r="2.5" fill="#f4ead8" />
          <circle cx={x} cy="89.5" r="2.5" fill="#f4ead8" />
        </React.Fragment>
      ))}
      <path
        fill="#c98a4b"
        transform="translate(6 0)"
        d="M185 69.5C185 40 170 22 145 22c-20 0-30 10-45 10C85 32 75 4 45 4 18 4 0 35 0 69.5S18 135 45 135c30 0 40-28 55-28s25 10 45 10c25 0 40-18 40-47.5z"
      />
      <path
        fill="#eec07c"
        d="M185 69.5C185 40 170 22 145 22c-20 0-30 10-45 10C85 32 75 4 45 4 18 4 0 35 0 69.5S18 135 45 135c30 0 40-28 55-28s25 10 45 10c25 0 40-18 40-47.5z"
      />
      <circle cx="126" cy="69.5" r="21" fill="none" stroke="#b0564a" strokeWidth="2" />
      <circle cx="126" cy="69.5" r="17.5" fill="#4f2840" />
      <rect x="37" y="43" width="10" height="53" rx="2" fill="#591929" />
      <rect x="147" y="53.5" width="197" height="31" fill="#a08377" />
      <path
        stroke="#f0dcc0"
        strokeMiterlimit="10"
        d={fretXs.map(x => `M${x} 53.5v31`).join('')}
      />
      <path stroke="#f4ead8" strokeWidth="2.5" d="M343.87 53.5v31" />
      {[302.94, 274.61, 249.14, 226.67].map(x => (
        <circle key={x} cx={x} cy="69" r=".99" fill="#fff" />
      ))}
      <circle cx="198.57" cy="59" r=".99" fill="#fff" />
      <circle cx="198.57" cy="79" r=".99" fill="#fff" />
      {stringYs.map((y, i) => (
        <path key={y} stroke="#000" strokeWidth={stringWidths[i]} d={`M42 ${y}h302.17`} />
      ))}
    </g>
  </svg>
)

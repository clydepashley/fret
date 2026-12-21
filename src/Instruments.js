// Each instrument lists its open strings as pitch classes (C = 0 ... B = 11),
// from the lowest-pitched string (drawn at the top of the neck) to the highest.
// A note index is `string * FRETS + (fret - 1)`, covering frets 1 to 12.
export const FRETS = 12

export const instruments = {
  bass: {
    id: 'bass',
    label: 'Bass',
    strings: [4, 9, 2, 7], // E A D G
    // Where the hand sits for each string when zoomed in on the neck.
    stringTops: ['84%', '89%', '96%', '102%'],
  },
  guitar: {
    id: 'guitar',
    label: 'Guitar',
    strings: [4, 9, 2, 7, 11, 4], // E A D G B E
    stringTops: ['77.4%', '82.9%', '88.5%', '94%', '99.6%', '105.1%'],
  },
}

export const instrumentList = [instruments.guitar, instruments.bass]

export const getNoteCount = instrument => instrument.strings.length * FRETS

export const getPitchClass = (instrument, note) => {
  const string = Math.floor(note / FRETS)
  const fret = (note % FRETS) + 1
  return (instrument.strings[string] + fret) % 12
}

// Pitch helpers. Pitches are MIDI note numbers (middle C = 60); a pitch class
// is the note within the octave (C = 0 ... B = 11). Accidentals are sharps.
export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

const LETTER_STEPS = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6]
const SHARPS = [false, true, false, true, false, false, true, false, true, false, true, false]

export const getPitchClass = midi => midi % 12

export const isSharp = midi => SHARPS[midi % 12]

// Staff position counted in lines and spaces: C0 = 0, D0 = 1 ... C1 = 7.
export const getStaffStep = midi =>
  (Math.floor(midi / 12) - 1) * 7 + LETTER_STEPS[midi % 12]

// `bottomLineStep` is the staff step of the clef's bottom line.
export const clefs = {
  treble: { bottomLineStep: 30 }, // E4
  bass: { bottomLineStep: 18 }, // G2
}

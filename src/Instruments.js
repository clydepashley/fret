import { getRandomInt } from './Utils'

// Each instrument lists its open strings as sounding MIDI pitches, from the
// lowest-pitched string (drawn at the top of the neck) to the highest.
// A note index is `string * FRETS + (fret - 1)`, covering frets 1 to 12.
export const FRETS = 12

// Guitar and bass are both written an octave above where they sound.
const WRITTEN_OCTAVE_SHIFT = 12

export const instruments = {
  bass: {
    id: 'bass',
    label: 'Bass',
    strings: [28, 33, 38, 43], // E1 A1 D2 G2
    clef: 'bass',
    // Where the hand sits for each string when zoomed in on the neck.
    stringTops: ['84%', '89%', '96%', '102%'],
    neck: { board: '#aa99a5', fret: '#724a40' },
  },
  guitar: {
    id: 'guitar',
    label: 'Guitar',
    strings: [40, 45, 50, 55, 59, 64], // E2 A2 D3 G3 B3 E4
    clef: 'treble',
    stringTops: ['77.4%', '82.9%', '88.5%', '94%', '99.6%', '105.1%'],
    neck: { board: '#a08377', fret: '#f0dcc0' },
  },
}

export const instrumentList = [instruments.guitar, instruments.bass]

export const getNoteCount = instrument => instrument.strings.length * FRETS

// The pitch of a fretboard position as it is written on the staff.
export const getWrittenMidi = (instrument, note) => {
  const string = Math.floor(note / FRETS)
  const fret = (note % FRETS) + 1
  return instrument.strings[string] + fret + WRITTEN_OCTAVE_SHIFT
}

const shuffle = items => {
  const result = items.slice()
  for (let i = result.length - 1; i > 0; i--) {
    const j = getRandomInt(0, i)
    const tmp = result[i]
    result[i] = result[j]
    result[j] = tmp
  }
  return result
}

// The correct written pitch plus nearby wrong ones, in random order.
export const getStaffChoices = (instrument, midi, count = 4) => {
  const lowest = getWrittenMidi(instrument, 0)
  const highest = getWrittenMidi(instrument, getNoteCount(instrument) - 1)
  const nearby = []
  for (let offset = -5; offset <= 5; offset++) {
    const candidate = midi + offset
    if (offset !== 0 && candidate >= lowest && candidate <= highest) {
      nearby.push(candidate)
    }
  }
  return shuffle(shuffle(nearby).slice(0, count - 1).concat(midi))
}

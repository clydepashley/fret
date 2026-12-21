// The three ways a note can be shown. A game mode is a pair of these:
// one for the question and a different one for the answer.
export const representations = [
  { id: 'fretboard', label: 'Fretboard' },
  { id: 'staff', label: 'Staff' },
  { id: 'name', label: 'Name' },
]

export const isRepresentation = id => representations.some(r => r.id === id)

export const answerPrompts = {
  name: ['Which note', 'is this?'],
  fretboard: ['Find it on', 'the neck'],
  staff: ['Find it on', 'the staff'],
}

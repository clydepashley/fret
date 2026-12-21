import React, { Component } from 'react'
import styled from 'styled-components'
import Character from '../Components/CharacterCSS'
import { NoteSelector } from '../Components/NoteSelector'
import { StyledButton } from '../Components/StyledButton'
import { OptionSelector } from '../Components/OptionSelector'
import { Staff } from '../Components/Staff'
import { StaffChoices } from '../Components/StaffChoices'
import { FretboardInput } from '../Components/FretboardInput'
import {
  instruments,
  instrumentList,
  getNoteCount,
  getWrittenMidi,
  getStaffChoices,
} from '../Instruments'
import { NOTE_NAMES, getPitchClass } from '../Notes'
import { representations, isRepresentation, answerPrompts } from '../Modes'
import { getRandomNote } from '../Utils'
import config from '../Config.json'

// Every size in the game is a multiple of --u, chosen by the screen's shape:
// - Tall (phones held upright): 1% of the width, so the game fills the screen
//   edge to edge as originally designed. Larger tall screens also shrink to
//   fit the height, but never below phone size.
// - Squarish: same stacked layout (100 units wide, up to ~185 tall), sized to
//   fit both the width and the height.
// - Wide: question and answer side by side (200 units wide, up to ~96 tall),
//   sized to fit both the width and the height.
const TALL = '(max-aspect-ratio: 3/4)'
const WIDE = '(min-aspect-ratio: 6/5)'

const Container = styled.div`
  /* Prefer the height that excludes mobile browser bars, where supported. */
  --vh: 1vh;
  @supports (height: 1dvh) {
    --vh: 1dvh;
  }
  --u: min(1vw, var(--vh) * 0.54, 10px);
  --start-pull: calc(var(--u) * -23);
  display: flex;
  justify-content: center;

  @media ${TALL} {
    --u: min(1vw, max(var(--vh) * 0.54, 5px), 10px);
  }

  @media ${WIDE} {
    --u: min(0.5vw, var(--vh) * 1.04, 10px);
    --start-pull: 0px;
    min-height: 100vh;
    min-height: 100dvh;
    align-items: center;
  }
`

const Layout = styled.div`
  width: calc(var(--u) * 100);

  @media ${WIDE} {
    display: flex;
    align-items: center;
    width: calc(var(--u) * 200);
  }
`

// Clips the zoomed-in instrument so it cannot spill into the answer pane.
const QuestionPane = styled.div`
  position: relative;
  flex: none;
  width: calc(var(--u) * 100);
  overflow: hidden;
`

const AnswerPane = styled.div`
  position: relative;
  flex: none;
  width: calc(var(--u) * 100);
`

const Title = styled.p`
  position: absolute;
  top: 0;
  font-family: 'Bungee', cursive;
  font-size: calc(var(--u) * 10);
  color: #8e8e93;
  width: 100%;
  text-align: center;
  margin: calc(var(--u) * 10) 0 0;
`

const InfoText = styled.p`
  font-family: 'Bungee', cursive;
  font-size: calc(var(--u) * 7);
  color: #8e8e93;
  text-align: center;
  margin: calc(var(--u) * 3) 0;
`

// Question shown in place of the character when the question is not a
// fretboard position. The top margin clears the absolutely placed title.
const StaffPrompt = styled.div`
  width: calc(var(--u) * 30);
  margin: calc(var(--u) * 38) auto calc(var(--u) * 2);
  background-color: #fff8ec;
  border-radius: calc(var(--u) * 4);
  line-height: 0;
`

const NamePrompt = styled.p`
  font-family: 'Bungee', cursive;
  font-size: calc(var(--u) * 30);
  line-height: 1;
  color: #e88885;
  text-align: center;
  margin: calc(var(--u) * 40) 0 calc(var(--u) * 4);
`

const STORAGE_KEYS = {
  instrumentId: 'fret.instrument',
  questionType: 'fret.question',
  answerType: 'fret.answer',
}

const load = (key, isValid, fallback) => {
  try {
    const saved = window.localStorage.getItem(key)
    return isValid(saved) ? saved : fallback
  } catch (e) {
    return fallback
  }
}

const save = (key, value) => {
  try {
    window.localStorage.setItem(key, value)
  } catch (e) {
    // Storage unavailable: the choice just won't be remembered.
  }
}

const loadSettings = () => {
  const instrumentId = load(STORAGE_KEYS.instrumentId, id => Boolean(instruments[id]), 'guitar')
  let questionType = load(STORAGE_KEYS.questionType, isRepresentation, 'fretboard')
  let answerType = load(STORAGE_KEYS.answerType, isRepresentation, 'name')
  if (questionType === answerType) {
    questionType = 'fretboard'
    answerType = 'name'
  }
  return { instrumentId, questionType, answerType }
}

const gameStates = {
  waitingToStart: 'WAITING',
  gameInProgress: 'PROGRESS',
  finished: 'FINISHED'
}


export default class FredboardScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // Fretboard position being asked about, whichever way it is shown.
      note: null,
      // Options offered when the answer is given on the staff.
      staffChoices: null,
      countdown: 0,
      gameState: gameStates.waitingToStart,
      score: 0,
      ...loadSettings(),
    };
  }

  componentWillUnmount() {
    clearInterval(this.countdownTimer);
  }

  getInstrument = () => instruments[this.state.instrumentId]

  nextQuestion = () => {
    const instrument = this.getInstrument()
    const note = getRandomNote(getNoteCount(instrument))
    const staffChoices = this.state.answerType === 'staff'
      ? getStaffChoices(instrument, getWrittenMidi(instrument, note))
      : null
    return { note, staffChoices }
  }

  selectInstrument = (instrumentId) => {
    this.setState({ instrumentId })
    save(STORAGE_KEYS.instrumentId, instrumentId)
  }

  // Question and answer must differ, so picking the other one's value swaps them.
  selectQuestionType = (questionType) => {
    const answerType = questionType === this.state.answerType
      ? this.state.questionType
      : this.state.answerType
    this.setMode(questionType, answerType)
  }

  selectAnswerType = (answerType) => {
    const questionType = answerType === this.state.questionType
      ? this.state.answerType
      : this.state.questionType
    this.setMode(questionType, answerType)
  }

  setMode = (questionType, answerType) => {
    this.setState({ questionType, answerType })
    save(STORAGE_KEYS.questionType, questionType)
    save(STORAGE_KEYS.answerType, answerType)
  }

  getTargetMidi = () => getWrittenMidi(this.getInstrument(), this.state.note)

  handleNameAnswer = (pitchClass) => {
    this.scoreAnswer(pitchClass === getPitchClass(this.getTargetMidi()))
  }

  handleStaffAnswer = (midi) => {
    this.scoreAnswer(midi === this.getTargetMidi())
  }

  // Several positions can be right: any with the same pitch as a staff note,
  // or any octave of a named note.
  handleFretboardAnswer = (note) => {
    const midi = getWrittenMidi(this.getInstrument(), note)
    const target = this.getTargetMidi()
    const correct = this.state.questionType === 'staff'
      ? midi === target
      : getPitchClass(midi) === getPitchClass(target)
    this.scoreAnswer(correct)
  }

  scoreAnswer = (correct) => {
    this.setState({
      score: correct ? this.state.score + 1 : this.state.score - 1,
      ...this.nextQuestion()
    });
  }

  tick = () => {
    const newCountdown = this.state.countdown - 1
    if (newCountdown < 1) {
      this.finishGame()
    } else {
      this.setState({ countdown: newCountdown });
    }
  }

  startGame = () => {
    this.setState({
      countdown: config.GAME_TIME,
      gameState: gameStates.gameInProgress,
      score: 0,
      ...this.nextQuestion()
    })
    this.countdownTimer = setInterval(
      () => this.tick(),
      1000
    );
  }

  finishGame = () => {
    clearInterval(this.countdownTimer);
    this.setState({
      countdown: 'time up',
      note: null,
      staffChoices: null,
      gameState: gameStates.finished
    });
  }

  renderQuestion() {
    const { note, questionType } = this.state
    const instrument = this.getInstrument()
    const playing = this.state.gameState === gameStates.gameInProgress

    if (!playing || questionType === 'fretboard') {
      return <Character note={playing ? note : null} instrument={instrument} />
    }
    if (questionType === 'staff') {
      return (
        <StaffPrompt>
          <Staff clef={instrument.clef} midi={this.getTargetMidi()} />
        </StaffPrompt>
      )
    }
    return <NamePrompt>{NOTE_NAMES[getPitchClass(this.getTargetMidi())]}</NamePrompt>
  }

  renderAnswer() {
    const { answerType, staffChoices } = this.state
    const instrument = this.getInstrument()

    if (answerType === 'fretboard') {
      return <FretboardInput instrument={instrument} onSelect={this.handleFretboardAnswer} />
    }
    if (answerType === 'staff') {
      return <StaffChoices clef={instrument.clef} choices={staffChoices} onSelect={this.handleStaffAnswer} />
    }
    return <NoteSelector onSelectNote={this.handleNameAnswer} />
  }

  render() {
    const { gameState, score, countdown, instrumentId, questionType, answerType } = this.state
    const playing = gameState === gameStates.gameInProgress

    const finalScoreText = gameState === gameStates.finished
      ? <InfoText>{`You scored ${score}`}</InfoText>
      : null

    const startButton = !playing
      ? <StyledButton title="start" onClick={this.startGame}></StyledButton>
      : null

    const settings = !playing
      ? (<>
        <OptionSelector caption="Instrument" options={instrumentList} selectedId={instrumentId} onSelect={this.selectInstrument} />
        <OptionSelector caption="Question" options={representations} selectedId={questionType} onSelect={this.selectQuestionType} />
        <OptionSelector caption="Answer" options={representations} selectedId={answerType} onSelect={this.selectAnswerType} />
      </>)
      : null

    const gameInfo = playing
      ? (<>
        {this.renderAnswer()}
        <InfoText>{`score: ${score}`}</InfoText>
        <InfoText>{countdown}</InfoText>
      </>)
      : null

    const prompt = answerPrompts[answerType]
    const title = playing
      ? <Title>{prompt[0]} <br/>{prompt[1]}</Title>
      : null

    return (
      <Container>
        <Layout>
          <QuestionPane>
            {title}
            {this.renderQuestion()}
          </QuestionPane>
          <AnswerPane>
            {gameInfo}
            {startButton}
            {settings}
            {finalScoreText}
          </AnswerPane>
        </Layout>
      </Container>
    )
  }
}

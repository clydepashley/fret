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

const Container = styled.div`
  overflow: hidden;
`
const Title = styled.p`
  position: absolute;
  font-family: 'Bungee', cursive;
  font-size:52px;
  font-size: 10vw;
  color: #8e8e93;
  width: 100%;
  text-align: center;
  margin-bottom: 0;
`

const InfoText = styled.p`
  font-family: 'Bungee', cursive;
  font-size:42px;
  font-size: 7vw;
  color: #8e8e93;
  text-align: center;
  margin: 3vw 0;
`

// Question shown in place of the character when the question is not a
// fretboard position. The top margin clears the absolutely placed title.
const StaffPrompt = styled.div`
  width: 30vw;
  margin: 38vw auto 2vw;
  background-color: #fff8ec;
  border-radius: 4vw;
  line-height: 0;
`

const NamePrompt = styled.p`
  font-family: 'Bungee', cursive;
  font-size: 120px;
  font-size: 30vw;
  line-height: 1;
  color: #e88885;
  text-align: center;
  margin: 40vw 0 4vw;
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
        {title}
        {this.renderQuestion()}
        {gameInfo}
        {startButton}
        {settings}
        {finalScoreText}
        
      </Container>
    )
  }
}

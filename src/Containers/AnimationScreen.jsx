import React, { Component, Fragment } from 'react'
import styled from 'styled-components'
import Character from '../Components/Character'
import { NoteSelector } from '../Components/NoteSelector'
import { StyledButton } from '../Components/StyledButton'
import { getRandomNote } from '../Utils'
import config from '../Config.json'

const Container = styled.div`
  overflow: hidden;
`
const Title = styled.p`
  font-family: 'Bungee', cursive;
  font-size:52px;
  color: #8e8e93;
  padding: 20px;
  margin-bottom: 0;
`

const InfoText = styled.p`
  font-family: 'Bungee', cursive;
  font-size:42px;
  color: #8e8e93;
  padding: 20px;
  margin-bottom: 0;
  margin-top:0;
`

const gameStates = {
  waitingToStart: 'WAITING',
  gameInProgress: 'PROGRESS',
  finished: 'FINISHED'
}


export default class FredboardScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      note: null,
      countdown: 0,
      gameState: gameStates.waitingToStart,
      score: 0,
    };
  }

  componentDidMount() {
    //this.startGame();
  }

  componentWillUnmount() {
    clearInterval(this.countdownTimer);
  }

  handleUserNoteInput = (baseMidiNoteNumber) => {
    const correct = baseMidiNoteNumber === baseMidiNoteNumbers[this.state.note]
    const newScore = correct ? this.state.score + 1 : this.state.score - 1
    this.setState({
      score: newScore,
      note: getRandomNote()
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
      note: getRandomNote()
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
      note:null,
      gameState: gameStates.finished
    });
    console.log('game finished');

  }

  render() {

    const finalScoreText = this.state.gameState === gameStates.finished
      ? <InfoText>{`You scored ${this.state.score}`}</InfoText>
      : null

    const startButton = this.state.gameState !== gameStates.gameInProgress
      ? <StyledButton title="   start   " onClick={() => this.startGame()}></StyledButton>
      : null
      

    const gameInfo = this.state.gameState === gameStates.gameInProgress
      ? (<Fragment>
        <NoteSelector onSelectNote={this.handleUserNoteInput} />
        <InfoText>{`score: ${this.state.score}`}</InfoText>
        <InfoText>{this.state.countdown}</InfoText>
      </Fragment>)
      : null

    return (
      <Container>
        {/*<Title>Which note am I playing?</Title>*/}
        <Character note={this.state.note}/>
        {gameInfo}
        {finalScoreText}
        {startButton}
      </Container>
    )
  }
}

// notes mapping
const baseMidiNoteNumbers = [
  5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 3, 4,
  10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
  3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2,
  8, 9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7,
]

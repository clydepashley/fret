import React, { Component } from 'react'
import styled from 'styled-components'
import Character from '../Components/CharacterCSS'
import { NoteSelector } from '../Components/NoteSelector'
import { StyledButton } from '../Components/StyledButton'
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

  componentWillUnmount() {
    clearInterval(this.countdownTimer);
  }

  handleUserNoteInput = (baseMidiNoteNumber) => {
    
    // notes mapping
    const baseMidiNoteNumbers = [
      5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 3, 4,
      10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
      3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2,
      8, 9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7,
    ]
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
      note: null,
      gameState: gameStates.finished
    });
    console.log('game finished');
  }

  render() {
    const { gameState, score, countdown } = this.state

    const finalScoreText = gameState === gameStates.finished
      ? <InfoText>{`You scored ${score}`}</InfoText>
      : null

    const startButton = gameState !== gameStates.gameInProgress
      ? <StyledButton title="start" onClick={this.startGame}></StyledButton>
      : null


    const gameInfo = gameState === gameStates.gameInProgress
      ? (<>
        <NoteSelector onSelectNote={this.handleUserNoteInput} />
        <InfoText>{`score: ${score}`}</InfoText>
        <InfoText>{countdown}</InfoText>
      </>)
      : null

    const title = gameState === gameStates.gameInProgress
      ? <Title>Which note <br/>is this?</Title>
      : null

    return (
      <Container>
        {title}
        <Character note={this.state.note} />
        {/* <Character note={11}/> */}
        {gameInfo}
        {startButton}
        {finalScoreText}
        
      </Container>
    )
  }
}

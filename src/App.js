import React, { Component } from 'react';
// import { BrowserRouter as Router, Route } from 'react-router-dom';
// import FretboardScreen from './Containers/FretboardScreen';
// import AnimationScreen from './Containers/AnimationScreen';
import CssAnimationScreen from './Containers/CssAnimationScreen';
import './App.css';

class App extends Component {
  render() {
    return (
      // <Router>
      //   <div>
      //     {/* <Route exact path="/css" component={FretboardScreen} />
      //     <Route exact path="/anim" component={AnimationScreen} /> */}
      //     <Route exact path="/" component={CssAnimationScreen} />
      //   </div>
      // </Router>
      <CssAnimationScreen/>
    );
  }
}

export default App;

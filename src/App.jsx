import { useEffect, useState } from 'react'
import Card from './components/Card.jsx'
import ScoreBoard from './components/ScoreBoard.jsx'
import GameBoard from './components/GameBoard.jsx'
import './App.css'


function App() {
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [numOfPic, setNumOfPic] = useState(4)

  function handleChangeNumOfPic(num) {
    setNumOfPic(Number(num))
  }

  return (
    <div className='app'>
      <ScoreBoard s={score} hs={highScore}/>
      <label><input onChange={handleChangeNumOfPic}></input></label>
      <GameBoard numOfPic={numOfPic} />

    </div>
  )
}

export default App

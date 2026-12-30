import { useEffect, useState } from 'react'
import Card from './components/Card.jsx'
import ScoreBoard from './components/ScoreBoard.jsx'
import GameBoard from './components/GameBoard.jsx'
import './App.css'


function App() {
  const [highScore, setHighScore] = useState(0)
  const [numOfPic, setNumOfPic] = useState(4)
  const [input, setInput] = useState('')
  const [selected, setSelected] = useState([])

  let score = selected.length

  function handleClickCard(id) {
    if (selected.includes(id)) {
      alert('endgame')
      return
    }
    setSelected(selected => [
      ...selected,
      id
    ])
  }
  function handleSetNumber(num) {
    setNumOfPic(Number(num))
  }


  return (
    <div className='app'>
      <ScoreBoard s={score} hs={highScore} />
      <label>Number of cards:
        <input value={input}
          onChange={e => setInput(e.target.value)} />
        <button onClick={() => handleSetNumber(input)} >OK</button>
      </label>
      <GameBoard numOfPic={numOfPic} handleClickCard={handleClickCard} />

    </div>
  )
}

export default App

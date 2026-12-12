import { useState, useEffect, useRef } from "react"
import Card from "./Card.jsx";



export default function GameBoard({ numOfPic }) {
    const [checkedIds, setCheckedIds] = useState([])
    const [selected, setSelected] = useState([])



    function handleClickCard(id) {
        console.log(id)
        if (selected.includes(id)) {
            alert('endgame')
            return
        }
        setSelected(selected => [
            ...selected,
            id
        ])

    }

    function addCheckID(id) {
        setCheckedIds(checkedIds => [
            ...checkedIds,
            id
        ])
    }
    const arr = []
    for (let i = 0; i < numOfPic; i++) {
        arr.push(i)
    }

    return (
        <div className="gameBoard">
            {arr.map(item => <Card key={item} checkedIds={checkedIds} cb={addCheckID} cbClick={handleClickCard} />)}
        </div>
    )
}
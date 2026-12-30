import { useState } from "react"
import Card from "./Card.jsx";

function shuffle(items) {
    const shuffled = [...items]

    for (let index = shuffled.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1))
        const item = shuffled[index]
        shuffled[index] = shuffled[randomIndex]
        shuffled[randomIndex] = item
    }

    if (shuffled.length > 1 && shuffled.every((item, index) => item === items[index])) {
        const firstItem = shuffled[0]
        shuffled[0] = shuffled[1]
        shuffled[1] = firstItem
    }

    return shuffled
}

export default function GameBoard({ numOfPic, handleClickCard }) {
    const [checkedIds, setCheckedIds] = useState([])
    const [cardOrder, setCardOrder] = useState(() =>
        Array.from({ length: numOfPic }, (_, index) => index)
    )
    const visibleOrder = cardOrder.length === numOfPic
        ? cardOrder
        : Array.from({ length: numOfPic }, (_, index) => index)

    function addCheckID(id) {
        setCheckedIds(checkedIds => [
            ...checkedIds,
            id
        ])
    }

    function handleCardClick(id) {
        handleClickCard(id)
        setCardOrder(shuffle(visibleOrder))
    }

    return (
        <div className="gameBoard">
            {visibleOrder.map(cardId => (
                <Card
                    key={cardId}
                    checkedIds={checkedIds}
                    cb={addCheckID}
                    cbClick={handleCardClick}
                />
            ))}
        </div>
    )
}
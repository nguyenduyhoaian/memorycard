import { useEffect, useRef, useState } from "react"

const MAX_CARD_ID = 1351 //from fetch("https://pokeapi.co/api/v2/pokemon").then(r=>r.json()).then(data=>data.count)

function getCard(Id) {
  const baseURL = "https://pokeapi.co/api/v2/pokemon/"
  const poke = fetch(`${baseURL}${Id}`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Cannot get pokemon id ${Id}: status ${response.status}`)
      }
      return response.json();
    })
    .then(response => {
      const imageURL = response.sprites.other.dream_world.front_default
      if (imageURL == null) throw new Error(`Image URL for [id:${Id}] is null`)
      return {
        id: Id,
        name: response.name,
        imgURL: response.sprites.other.dream_world.front_default
      }
    })
  return poke
}

export default function Card({ checkedIds, cb, cbClick }) {
  const [card, setCard] = useState(null)

  useEffect(() => {

    let hasCard = false
    async function loadCard() {

      while (!hasCard) {
        const newid = Math.floor(Math.random() * MAX_CARD_ID) + 1
        if (checkedIds.includes(newid)) continue
        cb(newid)
        try {
          const response = await getCard(newid)
          setCard(response)
          hasCard = true
        }
        catch (error) {
          console.log(error)
        }
      }
    }

    loadCard()

    return () => { hasCard = true }
  }, [])

  if (card == null) {
    return <div className="card">
      <p>Loading...</p>
    </div>
  }

  return (
    <div className="card" id={card.id} onClick={()=> cbClick(card.id)}>
      <img src={card.imgURL} alt={`Pokémon ${card.name}`} />
      <label>{card.name}</label>
    </div>
  )
}

import { useEffect, useState } from 'react'
import Card from './Card'

export default function Content() {
  const [cardsData, setCardsData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/cardsData.json')
        const data = await response.json()
        setCardsData(data)
      } catch (error) {
        console.error('Error', error)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <div className="grid grid-cols-2 mt-8 team-grid gap-10 sm:grid-cols-3 sm:gap-19 sm:team-grid-md">
        {cardsData.map((card) => (
          <Card title={card.title} name={card.name} image={card.image} />
        ))}
      </div>
    </>
  )
}

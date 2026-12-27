import { useState } from 'react'
import Greeting from './Greeting'
import NameChangeButton from './NameChangeButton'
import Card from './Card'

const names = ['Анна', 'Мария', 'Иван', 'Ольга', 'Дмитрий']

// Карточки для задачи 1 (6 штук, разные)
const cardsData = [
  { id: 1, title: 'Солнце', description: 'Звезда нашей системы', color: '#FFE066' },
  { id: 2, title: 'Луна', description: 'Спутник Земли', color: '#E0E0E0' },
  { id: 3, title: 'Марс', description: 'Красная планета', color: '#FF6B6B' },
  { id: 4, title: 'Венера', description: 'Утренняя звезда', color: '#FFB347' },
  { id: 5, title: 'Юпитер', description: 'Газовый гигант', color: '#D4A373' },
  { id: 6, title: 'Сатурн', description: 'Планета с кольцами', color: '#F4D03F' },
]

function Container() {
  // Имя выбирается случайно при первом рендере
  const [name, setName] = useState(() => names[Math.floor(Math.random() * names.length)])
  const [nameChanged, setNameChanged] = useState(false)

  const handleNameChange = () => {
    const newName = names[Math.floor(Math.random() * names.length)]
    setName(newName)
    setNameChanged(true)
  }

  return (
    <section>
      <Greeting name={name} nameChanged={nameChanged} />
      <NameChangeButton onNameChange={handleNameChange} />
      <div className="cards-row">
        {cardsData.map(card => (
          <Card key={card.id} title={card.title} description={card.description} color={card.color} />
        ))}
      </div>
    </section>
  )
}

export default Container
import { useState, useRef } from 'react'
import CardList from './CardList'

const initialCards = [
  { id: 1, title: 'Солнечный свет', description: 'Доходит до Земли за 8 минут 20 секунд.' },
  { id: 2, title: 'Юпитер', description: 'В Юпитере поместилось бы больше 1300 Земель.' },
  { id: 3, title: 'Нейтронная звезда', description: 'Чайная ложка ее вещества весит миллиарды тонн.' },
  { id: 4, title: 'Чёрная дыра', description: 'Объект с гравитацией настолько сильной, что даже свет не может её покинуть.' },
  { id: 5, title: 'Галактика', description: 'Гигантская система из звёзд, газа и пыли.' },
  { id: 6, title: 'Комета', description: 'Небесное тело с хвостом из газа и пыли.' },
  { id: 7, title: 'Астероид', description: 'Небольшое небесное тело, вращающееся вокруг Солнца.' },
  { id: 8, title: 'Туманность', description: 'Облако газа и пыли в космосе.' },
]

function CardsControlled() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  // Фильтрация (производное значение, не в state!)
  const filteredCards = initialCards.filter(card =>
    card.title.toLowerCase().includes(query.toLowerCase()) ||
    card.description.toLowerCase().includes(query.toLowerCase())
  )

  const handleClear = () => {
    setQuery('')
    inputRef.current.focus()
  }

  return (
    <section>
      <h2>Карточки (контролируемый инпут)</h2>
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Поиск..."
      />
      <button onClick={handleClear}>Очистить</button>
      {filteredCards.length === 0 ? (
        <p>Ничего не найдено</p>
      ) : (
        <CardList cards={filteredCards} />
      )}
    </section>
  )
}

export default CardsControlled
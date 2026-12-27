import { useState } from 'react'
import BookCard from './BookCard'
import DeliveryOptions from './DeliveryOptions'
import GiftSection from './GiftSection'
import OrderSummary from './OrderSummary'

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
]

function BookOrder() {
  const [books, setBooks] = useState(initialBooks)
  const [delivery, setDelivery] = useState({ method: 'pickup', address: '', point: '', giftWrap: false })
  const [isGift, setIsGift] = useState(false)
  const [giftNote, setGiftNote] = useState('')
  const [sent, setSent] = useState(false)

  const handleBookChange = (id, patch) => {
    setBooks(books.map(book => 
      book.id === id ? { ...book, ...patch } : book
    ))
    setSent(false)
  }

  const handleDeliveryChange = (patch) => {
    setDelivery({ ...delivery, ...patch })
    setSent(false)
  }

  const handleGiftChange = (patch) => {
    if ('isGift' in patch) setIsGift(patch.isGift)
    if ('giftNote' in patch) setGiftNote(patch.giftNote)
    setSent(false)
  }

  // Производные значения (не в state!)
  const booksCount = books.reduce((sum, book) => sum + book.qty, 0)
  const total = books.reduce((sum, book) => {
    const coverPrice = book.type === 'paper' && book.cover === 'hard' ? 200 : 0
    return sum + book.qty * (book.price + coverPrice)
  }, 0) + (delivery.giftWrap ? 100 : 0)

  const handleReset = () => {
    setBooks(initialBooks)
    setDelivery({ method: 'pickup', address: '', point: '', giftWrap: false })
    setIsGift(false)
    setGiftNote('')
    setSent(false)
  }

  const handleSubmit = () => {
    setSent(true)
  }

  return (
    <section>
      <h2>Заказ книг</h2>
      {books.map(book => (
        <BookCard key={book.id} book={book} onChange={(patch) => handleBookChange(book.id, patch)} />
      ))}
      <DeliveryOptions delivery={delivery} onChange={handleDeliveryChange} />
      <GiftSection isGift={isGift} giftNote={giftNote} onChange={handleGiftChange} />
      <OrderSummary booksCount={booksCount} total={total} />
      <button onClick={handleSubmit} disabled={booksCount === 0}>
        Оформить заказ
      </button>
      <button onClick={handleReset}>Сбросить</button>
      {sent && <pre>{JSON.stringify({ books, delivery, isGift, giftNote }, null, 2)}</pre>}
    </section>
  )
}

export default BookOrder
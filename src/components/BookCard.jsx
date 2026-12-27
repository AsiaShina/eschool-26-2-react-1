function BookCard({ book, onChange }) {
  const increment = () => onChange({ qty: book.qty + 1 })
  const decrement = () => {
    if (book.qty > 0) onChange({ qty: book.qty - 1 })
  }

  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>Цена: {book.price} руб.</p>
      <div className="qty-control">
        <button onClick={decrement}>-</button>
        <span>{book.qty}</span>
        <button onClick={increment}>+</button>
      </div>
      <label>
        <input
          type="radio"
          checked={book.type === 'paper'}
          onChange={() => onChange({ type: 'paper', cover: 'soft' })}
        />
        Бумажная
      </label>
      <label>
        <input
          type="radio"
          checked={book.type === 'ebook'}
          onChange={() => onChange({ type: 'ebook' })}
        />
        Электронная
      </label>
      {book.type === 'paper' && (
        <div className="cover-options">
          <label>
            <input
              type="radio"
              checked={book.cover === 'soft'}
              onChange={() => onChange({ cover: 'soft' })}
            />
            Мягкая обложка
          </label>
          <label>
            <input
              type="radio"
              checked={book.cover === 'hard'}
              onChange={() => onChange({ cover: 'hard' })}
            />
            Твёрдая обложка (+200 руб.)
          </label>
        </div>
      )}
    </div>
  )
}

export default BookCard
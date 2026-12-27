function OrderSummary({ booksCount, total }) {
  return (
    <div className="order-summary">
      <p>Количество книг: {booksCount}</p>
      <p>Итого: {total} руб.</p>
    </div>
  )
}

export default OrderSummary
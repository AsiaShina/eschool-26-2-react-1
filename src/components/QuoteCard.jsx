function QuoteCard({ quote }) {
  return (
    <div className="quote-card">
      <p className="quote-text">«{quote.quote}»</p>
      <p className="quote-author">— {quote.author}</p>
    </div>
  )
}

export default QuoteCard
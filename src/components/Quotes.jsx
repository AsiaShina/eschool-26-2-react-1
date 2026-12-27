import { useState, useEffect } from 'react'
import QuoteCard from './QuoteCard'
import CategorySelect from './CategorySelect'

function Quotes() {
  const [quote, setQuote] = useState(null)
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('loading')
  const [requestId, setRequestId] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const fetchQuote = async () => {
      // Определяем URL внутри функции
      const url = requestId === 0 && !category
        ? '/api/quoteoftheday'
        : `/api/randomquotes${category ? `?categories=${category}` : ''}`

      setStatus('loading')
      console.log('URL:', url)

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        })

        console.log('Response status:', response.status)

        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`)
        }

        const data = await response.json()
        console.log('Data:', data)

        setQuote(data[0])
        setStatus('success')
      } catch (error) {
        console.log('Error:', error)
        if (error.name !== 'AbortError') {
          setStatus('error')
        }
      }
    }

    fetchQuote()

    return () => controller.abort()
  }, [category, requestId])

  const handleRandom = () => {
    setCategory('')
    setRequestId(id => id + 1)
  }

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory)
    setRequestId(id => id + 1)
  }

  return (
    <section>
      <h2>Цитаты</h2>
      <CategorySelect value={category} onChange={handleCategoryChange} />
      <button onClick={handleRandom}>Получить случайную цитату</button>
      {status === 'loading' && <p>Загрузка...</p>}
      {status === 'error' && <p>Ошибка загрузки</p>}
      {status === 'success' && quote && <QuoteCard quote={quote} />}
    </section>
  )
}

export default Quotes
function TimerDisplay({ seconds }) {
  // MM:SS — производное значение, считаем при рендере, НЕ храним в state
  const minutes = Math.floor(seconds / 60)
  const secs = seconds % 60
  const formatted = `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`

  return <div className="timer-display">{formatted}</div>
}

export default TimerDisplay
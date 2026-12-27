import { useState, useEffect } from 'react'
import TimerDisplay from './TimerDisplay'
import TimerControls from './TimerControls'

function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => {
      // ВАЖНО: updater-функция, а не setSeconds(seconds + 1)
      // Иначе внутри интервала «застынет» старое значение seconds
      // и перемотка (+5/-5) будет затираться тиком
      setSeconds(s => s + 1)
    }, 1000)

    // Очистка: без неё после нескольких старт/стоп накопятся «забытые» интервалы
    return () => clearInterval(intervalId)
  }, [isRunning])

  const handleToggle = () => setIsRunning(r => !r)

  const handleBack = () => {
    setSeconds(s => Math.max(0, s - 5)) // не даём уйти ниже нуля
  }

  const handleForward = () => {
    setSeconds(s => s + 5)
  }

  const handleReset = () => {
    setSeconds(0)
    setIsRunning(false)
  }

  return (
    <section>
      <h2>Таймер</h2>
      <TimerDisplay seconds={seconds} />
      <TimerControls
        isRunning={isRunning}
        onToggle={handleToggle}
        onBack={handleBack}
        onForward={handleForward}
        onReset={handleReset}
      />
    </section>
  )
}

export default Timer
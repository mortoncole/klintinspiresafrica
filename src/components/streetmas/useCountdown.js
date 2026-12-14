import { useEffect, useState } from 'react'

function diff(target) {
  const ms = Math.max(0, target.getTime() - Date.now())
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    minutes: Math.floor(ms / 60000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
    done: ms === 0,
    now: Date.now(),
  }
}

export default function useCountdown(target) {
  const [state, setState] = useState(() => diff(target))
  useEffect(() => {
    const id = setInterval(() => setState(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])
  return state
}

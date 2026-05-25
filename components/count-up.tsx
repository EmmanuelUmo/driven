"use client"

import { useEffect, useState } from "react"

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

export function useCountUp(
  end: number,
  active: boolean,
  duration = 2000,
  delay = 0
) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return

    let startTime: number | null = null
    let frame = 0
    let delayTimeout: ReturnType<typeof setTimeout>

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setValue(Math.round(easeOutCubic(progress) * end))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    setValue(0)
    delayTimeout = setTimeout(() => {
      frame = requestAnimationFrame(step)
    }, delay)

    return () => {
      clearTimeout(delayTimeout)
      cancelAnimationFrame(frame)
    }
  }, [end, active, duration, delay])

  return value
}

type CountUpProps = {
  end: number
  active: boolean
  duration?: number
  delay?: number
  className?: string
  format?: (value: number) => string
}

export function CountUp({
  end,
  active,
  duration = 2000,
  delay = 0,
  className,
  format = (n) => String(n),
}: CountUpProps) {
  const value = useCountUp(end, active, duration, delay)
  return <span className={className}>{format(value)}</span>
}

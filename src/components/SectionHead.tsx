
import { useEffect, useRef, useState } from 'react'

interface Props {
  kicker: string
  title: string
  text?: string
}

export default function SectionHead({ kicker, title, text }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [typedLength, setTypedLength] = useState(0)

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || typedLength >= title.length) return

    const timer = window.setTimeout(() => {
      setTypedLength((length) => length + 1)
    }, 65)

    return () => window.clearTimeout(timer)
  }, [visible, typedLength, title.length])

  return (
    <div
      ref={sectionRef}
      className={`section-head ${visible ? 'typing-visible' : ''}`}
    >
      <span className="kicker">{kicker}</span>

      <h2 className="typing-title">
        {visible ? title.slice(0, typedLength) : '\u00A0'}
        {visible && typedLength < title.length && (
          <span className="typing-cursor" aria-hidden="true">|</span>
        )}
      </h2>

      {text && <p className="typing-description">{text}</p>}
    </div>
  )
}

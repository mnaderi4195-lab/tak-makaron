
import { useEffect, useState } from 'react'

const firstLine = 'سفره‌ای پر از '
const highlight = 'رنگ و طعم'
const secondLine = 'با تک ماکارون'

export default function Hero() {
  const [firstCount, setFirstCount] = useState(0)
  const [secondCount, setSecondCount] = useState(0)

  useEffect(() => {
    let first = 0
    let second = 0

    let firstTimer: number | undefined
    let secondTimer: number | undefined

    const start = window.setTimeout(() => {
      firstTimer = window.setInterval(() => {
        first += 1
        setFirstCount(first)

        if (first >= firstLine.length + highlight.length) {
          if (firstTimer !== undefined) {
            window.clearInterval(firstTimer)
            firstTimer = undefined
          }

          secondTimer = window.setInterval(() => {
            second += 1
            setSecondCount(second)

            if (second >= secondLine.length) {
              if (secondTimer !== undefined) {
                window.clearInterval(secondTimer)
                secondTimer = undefined
              }
            }
          }, 100)
        }
      }, 100)
    }, 500)

    return () => {
      window.clearTimeout(start)

      if (firstTimer !== undefined) {
        window.clearInterval(firstTimer)
      }

      if (secondTimer !== undefined) {
        window.clearInterval(secondTimer)
      }
    }
  }, [])

  const firstText = firstLine + highlight

  return (
    <section className="hero" id="top">
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />
      <div className="hero__blob hero__blob--3" />

      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__chip">طعمی که دوستش دارید</span>

          <h1 className="hero-main-title" dir="rtl">
            <span
              className={`hero-title-line ${
                secondCount === secondLine.length
                  ? 'hero-typing-done'
                  : ''
              }`}
            >
              {firstText.slice(0, firstCount).length > firstLine.length
                ? firstText.slice(0, firstCount).slice(0, firstLine.length)
                : firstText.slice(0, firstCount)}

              {firstCount > firstLine.length && (
                <em>
                  {firstText.slice(firstLine.length, firstCount)}
                </em>
              )}

              {firstCount < firstText.length && (
                <span className="hero-typing-cursor">|</span>
              )}
            </span>

            <span className="hero-title-second">
              {secondLine.slice(0, secondCount)}

              {firstCount === firstText.length &&
                secondCount < secondLine.length && (
                  <span className="hero-typing-cursor">|</span>
                )}
            </span>
          </h1>

          <p>
            پاستا، لازانیا، پیکوتک، پاپ‌کورن و مخلوط‌های آماده پخت؛
            همه برای لحظه‌های خوب خانوادگی.
          </p>

          <div className="hero__actions">
            <a href="#products" className="btn btn--primary">
              مشاهده محصولات
            </a>

            <a href="#recipes" className="btn btn--secondary">
              دستور پخت‌ها
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="نمای تبلیغاتی محصولات تک ماکارون"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              borderRadius: '24px',
            }}
          >
            <source
              src="/video/takmakaron-hero-optimized.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </div>
    </section>
  )
}

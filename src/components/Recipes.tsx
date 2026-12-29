import type { CSSProperties } from 'react'
import { recipes } from '../data'
import SectionHead from './SectionHead'

export default function Recipes() {
  return (
    <section className="section section--tint" id="recipes">
      <div className="container">
        <SectionHead
          kicker="دستور پخت"
          title="امروز چه بپزیم؟"
          text="ایده‌های ساده برای یک وعده خوشمزه."
        />
        <div className="rec-grid">
          {recipes.map((r, i) => (
            <article
              key={r.title}
              className="rec glass reveal"
              style={{ '--d': `${i * 90}ms` } as CSSProperties}
            >
              <div className="rec__img">
                <img src={r.image} alt={r.title} loading="lazy" />
                <span className="rec__time">{r.time}</span>
              </div>
              <div className="rec__body">
                <h3>{r.title}</h3>
                <p>{r.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

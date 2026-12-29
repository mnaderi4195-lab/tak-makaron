import type { CSSProperties } from 'react'
import { gallery } from '../data'

export default function Story() {
  return (
    <section className="section" id="story">
      <div className="container story">
        <div className="story__text glass reveal">
          <span className="kicker">داستان برند</span>
          <h2>طعم آشنا، کیفیتی که اعتماد می‌سازد</h2>
          <p>
            تک ماکارون با تنوعی از پاستا، تنقلات و مخلوط‌های آماده پخت، آشپزی روزمره را ساده‌تر
            و سفره‌های خانوادگی را رنگارنگ‌تر می‌کند. هدف ما همراهی همیشگی شما در آشپزخانه است.
          </p>
          <ul className="story__stats">
            <li>
              <strong>+۶</strong>
              <span>دسته محصول</span>
            </li>
            <li>
              <strong>+۱۰</strong>
              <span>طعم و انتخاب</span>
            </li>
            <li>
              <strong>۱۰۰٪</strong>
              <span>علاقه به آشپزی</span>
            </li>
          </ul>
        </div>
        <div className="story__gallery">
          {gallery.map((g, i) => (
            <div
              key={g}
              className="story__tile glass reveal"
              style={{ '--d': `${i * 90}ms` } as CSSProperties}
            >
              <img src={g} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

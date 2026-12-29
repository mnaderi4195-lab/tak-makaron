
import type { CSSProperties } from 'react'
import { categories } from '../data'
import SectionHead from './SectionHead'

interface CategoriesProps {
  onSelectCategory: (category: string) => void
}

export default function Categories({
  onSelectCategory,
}: CategoriesProps) {
  return (
    <section className="section" id="categories">
      <div className="container">
        <SectionHead
          kicker="دسته‌بندی"
          title="محصولات تک ماکارون"
          text="دسته موردنظرت را انتخاب کن و با محصولات متنوع آن آشنا شو."
        />

        <div className="cat-grid">
          {categories.map((c, i) => (
            <a
              key={c.title}
              href="#products"
              onClick={() => onSelectCategory(c.title)}
              className="cat glass reveal"
              style={{ '--d': `${i * 70}ms` } as CSSProperties}
            >
              <div className="cat__img">
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                />
              </div>

              <h3>{c.title}</h3>
              <p>{c.note}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

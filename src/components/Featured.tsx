
import { products, featuredProducts } from '../data'
import SectionHead from './SectionHead'

interface FeaturedProps {
  selectedCategory: string | null
}

function getCategory(name: string, tag: string) {
  if (name.includes('لازانیا')) return 'لازانیا'

  if (name.includes('پیکوتک') || name.includes('هیپوتاک')) {
    return 'پیکوتک'
  }

  if (name.includes('پاپ')) return 'پاپ‌کورن'

  if (
    tag.includes('آماده پخت') ||
    name.includes('آرد') ||
    name.includes('پودر کیک')
  ) {
    return 'مخلوط‌های آماده'
  }

  if (name.includes('الفبا') || tag.includes('شکل‌دار')) {
    return 'پاستای شکل‌دار'
  }

  if (
    tag.includes('پاستا') ||
    name.includes('پنه') ||
    name.includes('اسپاگتی')
  ) {
    return 'پاستا'
  }

  return null
}

export default function Featured({
  selectedCategory,
}: FeaturedProps) {
  const visibleProducts = selectedCategory
    ? products.filter(
        (product) =>
          getCategory(product.name, product.tag) === selectedCategory
      )
    : featuredProducts

  return (
    <section className="section section--tint" id="products">
      <div className="container">
        <SectionHead
          kicker="مجموعه محصولات"
          title={
            selectedCategory
              ? `محصولات ${selectedCategory}`
              : 'محصولات تک ماکارون'
          }
          text={
            selectedCategory
              ? `انواع محصولات دسته ${selectedCategory}.`
              : 'گزیده‌ای از محصولات تک ماکارون را مشاهده کنید.'
          }
        />

        {visibleProducts.length > 0 ? (
          <div className="prod-grid">
            {visibleProducts.map((p, i) => (
              <article
                key={`${p.name}-${p.weight ?? p.size ?? i}`}
                className="prod glass"
              >
                <span className="prod__tag">
                  {getCategory(p.name, p.tag) ?? p.tag}
                </span>

                <div className="prod__img">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                  />
                </div>

                <div className="prod__info">
                  <h3>{p.name}</h3>

                  {(p.weight || p.size) && (
                    <span className="prod__weight">
                      {p.weight || p.size}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: 'center', padding: '30px' }}>
            در حال حاضر محصولی برای این دسته ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  )
}


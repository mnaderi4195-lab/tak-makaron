
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Featured from './components/Featured'
import Story from './components/Story'
import Recipes from './components/Recipes'
import Footer from './components/Footer'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useReveal()

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  return (
    <>
      <Header />
      <main>
        <Hero />

        <Categories
          onSelectCategory={setSelectedCategory}
        />

        <Featured
          selectedCategory={selectedCategory}
        />

        <Story />
        <Recipes />
      </main>
      <Footer />
    </>
  )
}

import { useEffect, useState } from 'react'
import { slides } from '../data/slides'

function ImageSlider() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % slides.length)
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length)

  // automatyczna zmiana co 5 s; każda zmiana (też ręczna) zeruje licznik
  useEffect(() => {
    const timer = setTimeout(next, 5000)
    return () => clearTimeout(timer)
  }, [current])

  return (
    <div className="slider-container">
      {slides.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`Zdjęcie zwierzęcia ${i + 1}`}
          className={i === current ? 'slider-img active' : 'slider-img'}
        />
      ))}
      <button className="slider-btn prev-btn" onClick={prev}>&#10094;</button>
      <button className="slider-btn next-btn" onClick={next}>&#10095;</button>
    </div>
  )
}

export default ImageSlider
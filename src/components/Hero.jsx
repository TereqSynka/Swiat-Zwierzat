import { useEffect, useState } from 'react'
import { slides } from '../data/slides'

function Hero() {
  const [index, setIndex] = useState(0)
  const [prev, setPrev] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => {
        setPrev(current)
        return (current + 1) % slides.length
      })
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="hero" className="hero">
      {slides.map((src, i) => {
        let cls = 'hero-bg'
        if (i === index) cls += ' active zoom'
        if (i === prev) cls += ' leaving zoom'
        return <div key={src} className={cls} style={{ backgroundImage: `url('${src}')` }} />
      })}

      <div className="container hero-content">
        <h1>Poznaj świat zwierząt</h1>
        <p>Dowiedz się więcej o swoich ulubionych gatunkach zwierząt!</p>
        <div className="hero-buttons">
          <a href="#animals" className="btn btn-primary">Przeglądaj gatunki</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
import { trivia } from '../data/trivia'
import { useReveal } from '../hooks/useReveal'

function Trivia() {
  const [ref, visible] = useReveal()

  return (
    <section
      id="trivia"
      ref={ref}
      className={`trivia-section full-screen-section${visible ? ' visible' : ''}`}
    >
      <div className="container">
        <h2>Ciekawostki</h2>
        <div className="help-grid">
          {trivia.map((item) => (
            <div className="help-card" key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trivia
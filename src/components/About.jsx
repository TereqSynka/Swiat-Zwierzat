import ImageSlider from './ImageSlider'
import { useReveal } from '../hooks/useReveal'

function About() {
  const [ref, visible] = useReveal()

  return (
    <section
      id="about"
      ref={ref}
      className={`about-section full-screen-section${visible ? ' visible' : ''}`}
    >
      <div className="container">
        <div className="about-grid">
          <div className="about-text-wrapper">
            <div className="about-text">
              <h2>O stronie</h2>
              <p>
                Jesteśmy pasjonatami, którzy stworzyli ten portal z myślą o miłośnikach
                wszystkich domowych i egzotycznych zwierząt. Dzielimy się rzetelną wiedzą,
                poradami oraz ciekawostkami na temat psów, kotów, chomików, żółwi, ptaków i
                wielu innych gatunków. Dołącz do naszej społeczności i dowiedz się, jak lepiej
                zrozumieć oraz codziennie dbać o swoich czworonożnych i skrzydlatych przyjaciół!
              </p>
            </div>
          </div>
          <ImageSlider />
        </div>
      </div>
    </section>
  )
}

export default About
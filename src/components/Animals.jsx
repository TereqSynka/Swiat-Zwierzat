import { useState } from 'react'
import FilterButtons from './FilterButtons'
import AnimalCard from './AnimalCard'
import { animals, categories } from '../data/animals'
import { useReveal } from '../hooks/useReveal'

function Animals() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [ref, visible] = useReveal()

  const visibleAnimals = animals.filter(
    (animal) =>
      (filter === 'all' || animal.category === filter) &&
      animal.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <section
      id="animals"
      ref={ref}
      className={`animals-section full-screen-section${visible ? ' visible' : ''}`}
    >
      <div className="container">
        <h2>Poznaj zwierzęta</h2>
        <p className="section-desc">Wybierz kategorię, aby zobaczyć wybrane gatunki:</p>

        <FilterButtons
          categories={categories}
          activeFilter={filter}
          onFilterChange={setFilter}
        />

        <div className="search-box">
          <input
            type="search"
            className="search-input"
            placeholder="Szukaj gatunku, np. Beagle..."
            aria-label="Szukaj gatunku"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="animals-grid">
          {visibleAnimals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
          {visibleAnimals.length === 0 && (
            <p className="no-results">Nie znaleziono gatunków pasujących do wyszukiwania.</p>
          )}
        </div>
      </div>
    </section>
  )
}

export default Animals
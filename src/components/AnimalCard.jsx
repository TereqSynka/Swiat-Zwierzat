function AnimalCard({ animal }) {
  return (
    <article className="animal-card">
      <img src={animal.image} alt={animal.name} loading="lazy" />
      <div className="card-body">
        <span className="badge">{animal.badge}</span>
        <h3>{animal.name}</h3>
        <p className="desc">
          <strong>Cechy:</strong> {animal.traits}<br />
          <strong>Waga:</strong> {animal.weight}<br />
          <strong>Wzrost:</strong> {animal.height}
        </p>
      </div>
    </article>
  )
}

export default AnimalCard
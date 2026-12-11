function FilterButtons({ categories, activeFilter, onFilterChange }) {
  return (
    <div className="filter-buttons">
      {categories.map((category) => (
        <button
          key={category.id}
          className={activeFilter === category.id ? 'filter-btn active' : 'filter-btn'}
          onClick={() => onFilterChange(category.id)}
        >
          {category.label}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons
import "./index.css";

function Filters(props) {
  const {
    CategoryList,
    selectedCategories,
    setSelectedCategories,
    priceOrder,
    setPriceOrder,
    ratingOrder,
    setRatingOrder,
    onClearFilters,
  } = props;

  const onChangeCategories = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((each) => each !== category)
        : [...prev, category]
    );
  };

  return (
    <div>
      <h4 className="filter-heading">Categories</h4>

      <ul className="filter-category-list">
        {CategoryList.map((category) => (
          <li key={category} className="filter-item">
            <input
              type="checkbox"
              id={category}
              checked={selectedCategories.includes(category)}
              onChange={() => onChangeCategories(category)}
            />
            <label htmlFor={category}>{category}</label>
          </li>
        ))}
      </ul>

      <h4 className="filter-heading">Price</h4>

      <div className="filter-item">
        <input
          type="radio"
          id="price-high"
          name="price"
          checked={priceOrder === "HIGH"}
          onChange={() => setPriceOrder("HIGH")}
        />
        <label htmlFor="price-high">High to Low</label>
      </div>

      <div className="filter-item">
        <input
          type="radio"
          id="price-low"
          name="price"
          checked={priceOrder === "LOW"}
          onChange={() => setPriceOrder("LOW")}
        />
        <label htmlFor="price-low">Low to High</label>
      </div>

      <h4 className="filter-heading">Rating</h4>

      <div className="filter-item">
        <input
          type="radio"
          id="rating-high"
          name="rating"
          checked={ratingOrder === "HIGH"}
          onChange={() => setRatingOrder("HIGH")}
        />
        <label htmlFor="rating-high">High to Low</label>
      </div>

      <div className="filter-item">
        <input
          type="radio"
          id="rating-low"
          name="rating"
          checked={ratingOrder === "LOW"}
          onChange={() => setRatingOrder("LOW")}
        />
        <label htmlFor="rating-low">Low to High</label>
      </div>

      <button
        type="button"
        className="clear-filters-btn"
        onClick={onClearFilters}
      >
        Clear Filters
      </button>
    </div>
  );
}

export default Filters;

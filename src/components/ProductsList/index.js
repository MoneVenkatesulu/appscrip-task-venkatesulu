import { useState, useEffect } from "react";

import LoadingView from "../LoadingView";
import FailureView from "../FailureView";
import ProductItem from "../ProductItem";
import Filters from "../Filters";
import { fetchStatusConstants } from "../../constants";
import useDataFetching from "../../hooks";

import "./index.css";

function ProductList() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceOrder, setPriceOrder] = useState("");
  const [ratingOrder, setRatingOrder] = useState("");

  const url = "https://fakestoreapi.com/products";
  const data = useDataFetching(url);

  useEffect(() => {
    if (window.innerWidth >= 768) {
      setShowFilters(true);
    }
  }, []);

  const onClearFilters = () => {
    setSelectedCategories([]);
    setPriceOrder("");
    setRatingOrder("");
  };

  const successView = () => {
    const CategoryList = data.fetchedData.reduce((arr, cur) => {
      if (!arr.includes(cur.category)) {
        arr.push(cur.category);
        return arr;
      }
      return arr;
    }, []);

    let filteredProducts = [...data.fetchedData];

    if (selectedCategories.length > 0) {
      filteredProducts = filteredProducts.filter((each) =>
        selectedCategories.includes(each.category)
      );
    }

    if (priceOrder === "HIGH") {
      filteredProducts.sort((a, b) => b.price - a.price);
    } else if (priceOrder === "LOW") {
      filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (ratingOrder === "HIGH") {
      filteredProducts.sort((a, b) => b.rating.rate - a.rating.rate);
    } else if (ratingOrder === "LOW") {
      filteredProducts.sort((a, b) => a.rating.rate - b.rating.rate);
    }

    return (
      <div className="filters-products-container">
        {showFilters && (
          <div className="filter-container">
            <Filters
              CategoryList={CategoryList}
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              priceOrder={priceOrder}
              setPriceOrder={setPriceOrder}
              ratingOrder={ratingOrder}
              setRatingOrder={setRatingOrder}
              onClearFilters={onClearFilters}
            />
          </div>
        )}

        <div>
          <div className="products-list-heading-filters-btn">
            <h1>Products</h1>
            <button
              type="button"
              className="products-list-filters-btn"
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? <>Hide Filters</> : <>Show Filters</>}
            </button>
          </div>

          <ul className="products-list">
            {filteredProducts.map((each) => (
              <ProductItem key={each.id} product={each} />
            ))}
          </ul>
        </div>
      </div>
    );
  };

  switch (data.fetchStatus) {
    case fetchStatusConstants.inProgress:
      return <LoadingView />;
    case fetchStatusConstants.failure:
      return <FailureView errorMsg={data.errorMsg} />;
    case fetchStatusConstants.success:
      return successView();
    default:
      return null;
  }
}

export default ProductList;

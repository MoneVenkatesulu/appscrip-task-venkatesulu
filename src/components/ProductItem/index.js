import { Link } from "react-router-dom";

import "./index.css";

function ProductItem({ product }) {
  return (
    <li className="product-item">
      <Link to={`/product/${product.id}`} className="product-item-link">
        <img
          src={product.image}
          alt={product.title}
          className="product-item-img"
        />

        <h5>{product.title}</h5>

        <div className="product-price-rating">
          <p>RS/- {product.price}</p>
          <p>
            Rating: {product.rating.rate} / {product.rating.count}
          </p>
        </div>
      </Link>
    </li>
  );
}

export default ProductItem;

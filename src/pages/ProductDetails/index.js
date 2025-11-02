import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet";

import Header from "../../components/Header";
import LoadingView from "../../components/LoadingView";
import FailureView from "../../components/FailureView";
import { fetchStatusConstants } from "../../constants";
import useDataFetching from "../../hooks";

import "./index.css";

function ProductDetails() {
  const { id } = useParams();
  const url = `https://fakestoreapi.com/products/${id}`;
  const data = useDataFetching(url);

  const successView = () => {
    const {
      title,
      image,
      price,
      description,
      category,
      rating: { rate, count },
    } = data.fetchedData;

    const productSchema = {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: title,
      image: image,
      description: description,
      category: category,
      rating: rate,
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: price,
        availability: "https://schema.org/InStock",
      },
    };

    return (
      <div className="page-container">
        <Helmet>
          <title>{title}</title>
          <meta name="description" content={description} />

          <script type="application/ld+json">
            {JSON.stringify(productSchema)}
          </script>
        </Helmet>

        <Header />

        <main className="product-details page-content responsive-padding">
          <img src={image} alt={title} className="product-details-img" />
          <div className="product-details-content">
            <h4>{title}</h4>
            <p className="product-details-description">{description}</p>
            <p>
              <strong>category: </strong>
              {category}
            </p>
            <p>
              <strong>Price: </strong>
              Rs/- &nbsp;
              {price}
            </p>
            <p>
              <strong>Rating: </strong>
              {rate} / {count}
            </p>
          </div>
        </main>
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

export default ProductDetails;

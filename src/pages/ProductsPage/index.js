import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductList from "../../components/ProductsList";

import "./index.css";

function ProductsPage() {
  return (
    <div className="page-container">
      <Header />

      <div className="page-content">
        <main className="products-content responsive-padding">
          <ProductList />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default ProductsPage;

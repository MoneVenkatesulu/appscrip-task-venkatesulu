import { Link } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

import "./index.css";

function Home() {
  return (
    <div className="page-container">
      <Header />

      <div className="page-content">
        <main className="home-content responsive-padding">
          <h1>DISCOVER OUR PRODUCTS</h1>

          <p className="home-description">
            Explore our wide range of products designed to meet your needs.
            Browse through categories, check details, and make informed
            decisions.
          </p>

          <Link to="/products" className="home-navigate-link">
            Browse Products &gt;
          </Link>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Home;

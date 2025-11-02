import { useState, useEffect } from "react";

import {
  shopkartList,
  quickLinkList,
  followList,
  paymentList,
} from "../../constants";

import "./index.css";

function Footer() {
  const [showList, setShowList] = useState({
    shopkart: false,
    links: false,
    follow: false,
    payments: false,
  });

  useEffect(() => {
    if (window.innerWidth >= 576) {
      setShowList({
        shopkart: true,
        links: true,
        follow: true,
        payments: true,
      });
    }
  }, []);

  const onClickArrow = (category) =>
    setShowList((prev) => ({ ...prev, [category]: !prev[category] }));

  return (
    <footer className="footer-container responsive-padding">
      <section className="footer-section">
        <div>
          <h5 className="footer-sub-heading">BE THE FIRST TO KNOW</h5>
          <p className="footer-text">Sign up for updates from Shopkart</p>

          <form className="footer-form">
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Enter your e-mail..."
            />
            <button type="submit" className="footer-form-btn">
              SUBSCRIBE
            </button>
          </form>
        </div>

        <hr className="hr-line-mobile" />

        <div>
          <div>
            <h5 className="footer-sub-heading">CONTACT US</h5>
            <p className="footer-text">+91 1203 987 888</p>
            <p className="footer-text">customercare@shopkart.com</p>
          </div>

          <hr className="hr-line-mobile" />

          <div>
            <h5 className="footer-sub-heading">CURRENCY</h5>
            <p className="footer-text">&#8377; INR (INDIAN RUPEE)</p>
            <p className="footer-text">
              Transactions will be completed in Rupees and a currency reference
              is available on hover.
            </p>
          </div>
        </div>
      </section>

      <hr />

      <section className="footer-section">
        <nav>
          <div className="footer-arrow-container">
            <h5 className="footer-sub-heading">SHOPKART</h5>

            <button
              type="button"
              className="arrow-btn"
              onClick={() => onClickArrow("shopkart")}
            >
              {showList.shopkart ? <>&#x25B2;</> : <>&#x25BC;</>}
            </button>
          </div>

          {showList.shopkart && (
            <ul className="footer-list">
              {shopkartList.map((text) => (
                <li key={text} className="footer-text">
                  {text}
                </li>
              ))}
            </ul>
          )}
        </nav>

        <hr className="hr-line-mobile" />

        <nav>
          <div className="footer-arrow-container">
            <h5 className="footer-sub-heading">QUICK LINKS</h5>

            <button
              type="button"
              className="arrow-btn"
              onClick={() => onClickArrow("links")}
            >
              {showList.links ? <>&#x25B2;</> : <>&#x25BC;</>}
            </button>
          </div>

          {showList.links && (
            <ul className="footer-list">
              {quickLinkList.map((text) => (
                <li key={text} className="footer-text">
                  {text}
                </li>
              ))}
            </ul>
          )}
        </nav>

        <hr className="hr-line-mobile" />

        <div>
          <div>
            <div className="footer-arrow-container">
              <h5 className="footer-sub-heading">FOLLOW UP</h5>

              <button
                type="button"
                className="arrow-btn"
                onClick={() => onClickArrow("follow")}
              >
                {showList.follow ? <>&#x25B2;</> : <>&#x25BC;</>}
              </button>
            </div>

            {showList.follow && (
              <ul className="footer-list footer-btns-container">
                {followList.map((text) => (
                  <li key={text}>
                    <button type="button" className="footer-btn">
                      {text}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <hr className="hr-line-mobile" />

          <div>
            <div className="footer-arrow-container">
              <h5 className="footer-sub-heading footer-arrow-container">
                SHOPKART ACCEPTS
              </h5>

              <button
                type="button"
                className="arrow-btn"
                onClick={() => onClickArrow("payments")}
              >
                {showList.payments ? <>&#x25B2;</> : <>&#x25BC;</>}
              </button>
            </div>

            {showList.payments && (
              <ul className="footer-list footer-btns-container">
                {paymentList.map((text) => (
                  <li key={text}>
                    <button type="button" className="footer-btn">
                      {text}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <p className="footer-copyright footer-text">
        &copy; 2026 Shopkart. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;


import { Link } from 'react-router-dom';
import '../styles/footer.css';

function Footer() {
  return (
    <footer className="cbtl-footer">
      <div className="container">
        <div className="row g-4">

          {/* Brand Information */}
          <div className="col-md-5">
            <h3 className="footer-brand">
              THE COFFEE BEAN
              <span>& TEA LEAF</span>
            </h3>

            <p className="footer-description">
              Bringing people together through quality coffee,
              tea, and memorable moments.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="col-md-3">
            <h5>Explore</h5>

            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/menu">Our Menu</Link>
              </li>

              <li>
                <Link to="/about">Our Story</Link>
              </li>

              <li>
                <Link to="/locations">Locations</Link>
              </li>
            </ul>
          </div>

          {/* Official Website */}
          <div className="col-md-4">
            <h5>Official Website</h5>

            <p>
              Visit the official Coffee Bean & Tea Leaf
              Philippines website.
            </p>

            <a
              href="https://www.coffeebean.com.ph/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-website-link"
            >
              coffeebean.com.ph
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} The Coffee Bean & Tea Leaf
            Redesign. For educational purposes only.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

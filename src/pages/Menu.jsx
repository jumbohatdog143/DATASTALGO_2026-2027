
import { useState } from 'react';
import menuData from '../data/menuData';
import ProductCard from '../components/ProductCard';
import '../styles/menu.css';

function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Coffee', 'Tea', 'Ice Blended', 'Food'];

  const filteredProducts =
    activeCategory === 'All'
      ? menuData
      : menuData.filter(
          (product) => product.category === activeCategory
        );

  return (
    <main className="menu-page">
      {/* Menu Banner */}
      <section className="menu-hero">
        <div className="container">
          <p className="section-label">THE COFFEE BEAN & TEA LEAF</p>
          <h1>Our Menu</h1>
          <p>
            Discover coffee, tea, blended drinks, and delicious treats
            for every moment.
          </p>
        </div>
      </section>

      {/* Product Menu */}
      <section className="menu-products-section">
        <div className="container">
          <div className="menu-heading">
            <h2>Explore Our Selections</h2>
            <p>Find something you'll love in every category.</p>
          </div>

          {/* Category Filters */}
          <div className="menu-filters">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`menu-filter-button ${
                  activeCategory === category ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Cards */}
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div className="col-sm-6 col-lg-4" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <p className="menu-price-note">
            Sample products and prices for educational demonstration.
            Actual menu items, availability, and prices may vary by store.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Menu;

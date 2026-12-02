
import { Link } from 'react-router-dom';
import '../styles/home.css';

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container home-hero-content">
          <p className="hero-label">THE COFFEE BEAN & TEA LEAF</p>

          <h1>
            A Better Cup.
            <br />
            A Better Day.
          </h1>

          <p className="hero-description">
            Discover your favorite coffee, tea, and moments worth sharing.
          </p>

          <Link to="/menu" className="btn cbtl-button">
            Explore Our Menu
          </Link>
        </div>
      </section>

      {/* Brand Introduction */}
      <section className="brand-intro container">
        <p className="section-label">WELCOME TO CBTL</p>

        <h2>More Than Just Coffee</h2>

        <p>
          From carefully selected coffee beans to thoughtfully blended teas,
          The Coffee Bean & Tea Leaf brings people together through the
          simple joy of a good cup.
        </p>

        <Link to="/about" className="text-link">
          Discover Our Story →
        </Link>
      </section>

      {/* Featured Categories */}
      <section className="featured-section">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">FIND YOUR FAVORITE</p>
            <h2>Something for Every Mood</h2>
            <p>Explore some of the drinks and treats we offer.</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <article className="category-card">
                <img
                  src="https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800"
                  alt="A freshly prepared coffee drink"
                />
                <div className="category-card-content">
                  <h3>Coffee</h3>
                  <p>Enjoy espresso favorites and refreshing cold brews.</p>
                  <Link to="/menu">Explore Coffee →</Link>
                </div>
              </article>
            </div>

            <div className="col-md-4">
              <article className="category-card">
                <img
                  src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800"
                  alt="A cup of freshly brewed tea"
                />
                <div className="category-card-content">
                  <h3>Tea</h3>
                  <p>Discover comforting and refreshing tea selections.</p>
                  <Link to="/menu">Explore Tea →</Link>
                </div>
              </article>
            </div>

            <div className="col-md-4">
              <article className="category-card">
                <img
                  src="https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800"
                  alt="A creamy blended beverage"
                />
                <div className="category-card-content">
                  <h3>Ice Blended</h3>
                  <p>Treat yourself to a cool and creamy favorite.</p>
                  <Link to="/menu">Explore Ice Blended →</Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section className="visit-section">
        <div className="container">
          <p className="section-label">YOUR NEXT COFFEE BREAK</p>
          <h2>Make Time for Something Good.</h2>
          <p>
            Find a CBTL store and enjoy your favorite drink wherever your
            day takes you.
          </p>
          <Link to="/locations" className="btn cbtl-button">
            Find a Store
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;

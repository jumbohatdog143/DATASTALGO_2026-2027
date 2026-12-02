
import { Link } from 'react-router-dom';
import '../styles/about.css';

function About() {
  const milestones = [
    {
      year: '1963',
      title: 'Where It All Began',
      description:
        'The first Coffee Bean & Tea Leaf store opened in Southern California, where founder Herb Hyman began importing and roasting coffee.',
    },
    {
      year: '1987',
      title: 'The Ice Blended® Drink',
      description:
        'A barista at the Westwood, California store invented the famous Ice Blended drink.',
    },
    {
      year: '1988',
      title: 'Introduction of Chai Tea Latte',
      description:
        'The Chai Tea Latte became another part of the brand’s beverage story.',
    },
    {
      year: '2003',
      title: 'Arrival in the Philippines',
      description:
        'The Coffee Bean & Tea Leaf opened its first store in the Philippines.',
    },
  ];

  const values = [
    {
      letter: 'F',
      name: 'Friendliness',
      description: 'Creating welcoming experiences for everyone.',
    },
    {
      letter: 'R',
      name: 'Respect',
      description: 'Treating customers and team members with respect.',
    },
    {
      letter: 'O',
      name: 'Ownership',
      description: 'Taking responsibility for our actions and work.',
    },
    {
      letter: 'T',
      name: 'Teamwork',
      description: 'Working together to provide quality service.',
    },
    {
      letter: 'H',
      name: 'Honesty',
      description: 'Building trust through honesty and integrity.',
    },
    {
      letter: 'E',
      name: 'Excellence',
      description: 'Striving to provide the best experience possible.',
    },
  ];

  return (
    <main className="about-page">
      {/* About Hero */}
      <section className="about-hero">
        <div className="container">
          <p className="section-label">OUR STORY</p>
          <h1>More Than a Cup of Coffee</h1>
          <p>
            A story of coffee, tea, craftsmanship, and meaningful
            connections since 1963.
          </p>
        </div>
      </section>

      {/* Brand Introduction */}
      <section className="about-introduction container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000"
              alt="Coffee being prepared in a coffee shop"
              className="about-main-image"
            />
          </div>

          <div className="col-lg-6">
            <p className="section-label">WHO WE ARE</p>
            <h2>Steeped in Southern California. Steeped in Culture.</h2>

            <p>
              The Coffee Bean & Tea Leaf began in Southern California
              in 1963. Since then, the brand has focused on connecting
              customers with carefully handcrafted coffee and tea.
            </p>

            <p>
              Today, it continues to bring people together through
              quality beverages, welcoming service, and shared moments.
            </p>

            <Link to="/menu" className="text-link">
              Discover Our Menu →
            </Link>
          </div>
        </div>
      </section>

      {/* Coffee and Tea Heritage */}
      <section className="about-heritage">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">OUR HERITAGE</p>
            <h2>Quality from Seed to Cup</h2>
            <p>
              Every cup begins with carefully selected ingredients
              and attention to quality.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <article className="heritage-card">
                <img
                  src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900"
                  alt="Coffee beans"
                />
                <div className="heritage-card-content">
                  <h3>Carefully Selected Coffee</h3>
                  <p>
                    CBTL selects from the top 1% of Arabica beans
                    from the world's leading coffee-growing regions.
                  </p>
                </div>
              </article>
            </div>

            <div className="col-md-6">
              <article className="heritage-card">
                <img
                  src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900"
                  alt="Freshly prepared tea"
                />
                <div className="heritage-card-content">
                  <h3>Thoughtfully Blended Tea</h3>
                  <p>
                    CBTL works with tea estates and hand-blends
                    its tea leaves locally for freshness.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Timeline */}
      <section className="about-timeline container">
        <div className="section-heading">
          <p className="section-label">OUR JOURNEY</p>
          <h2>A Story Through the Years</h2>
        </div>

        <div className="timeline-list">
          {milestones.map((milestone) => (
            <article className="timeline-item" key={milestone.year}>
              <div className="timeline-year">{milestone.year}</div>

              <div className="timeline-content">
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <article className="mission-card">
                <p className="section-label">OUR VISION</p>
                <h2>To be Number 1 in quality and in the hearts and minds of our customers.</h2>
              </article>
            </div>

            <div className="col-md-6">
              <article className="mission-card">
                <p className="section-label">OUR MISSION</p>
                <h2>To connect with and completely satisfy our customers each and every time.</h2>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* FROTHe Values */}
      <section className="values-section container">
        <div className="section-heading">
          <p className="section-label">WHAT WE BELIEVE IN</p>
          <h2>Our FROTHe Values</h2>
          <p>
            The guiding principles behind the way CBTL serves
            its customers and community.
          </p>
        </div>

        <div className="row g-4">
          {values.map((value) => (
            <div className="col-sm-6 col-lg-4" key={value.letter}>
              <article className="value-card">
                <span className="value-letter">{value.letter}</span>
                <h3>{value.name}</h3>
                <p>{value.description}</p>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* About Page Call to Action */}
      <section className="about-cta">
        <div className="container">
          <p className="section-label">YOUR CBTL EXPERIENCE</p>
          <h2>Find Your Next Favorite</h2>
          <p>
            Explore handcrafted drinks and discover something
            special for your next coffee break.
          </p>

          <Link to="/menu" className="btn cbtl-button">
            Explore Our Menu
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;

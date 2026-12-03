
import { useState } from 'react';
import locationsData from '../data/locationsData';
import LocationCard from '../components/LocationCard';
import '../styles/locations.css';

function Locations() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');

  const cities = [
    'All',
    ...new Set(locationsData.map((location) => location.city)),
  ];

  const filteredLocations = locationsData.filter((location) => {
    const matchesSearch =
      location.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
      location.address.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity =
      selectedCity === 'All' || location.city === selectedCity;

    return matchesSearch && matchesCity;
  });

  return (
    <main className="locations-page">
      {/* Locations Hero */}
      <section className="locations-hero">
        <div className="container">
          <p className="section-label">FIND YOUR CBTL</p>
          <h1>Visit Us</h1>
          <p>
            Find a place to enjoy your favorite coffee, tea,
            and Ice Blended drinks.
          </p>
        </div>
      </section>

      {/* Locations Introduction */}
      <section className="locations-intro container">
        <p className="section-label">YOUR NEXT COFFEE BREAK</p>
        <h2>Find a Store Near You</h2>
        <p>
          Explore selected CBTL Kitchen locations in the Philippines.
          Visit the official store locator for the complete branch list
          and the latest store information.
        </p>

        <a
          href="https://www.coffeebean.com.ph/store-locator/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn cbtl-button"
        >
          Open Official Store Locator
        </a>
      </section>

      {/* Search and Filter */}
      <section className="locations-list-section">
        <div className="container">
          <div className="locations-heading">
            <h2>Selected Store Locations</h2>
            <p>Search by store name, area, or city.</p>
          </div>

          <div className="location-controls">
            <div className="location-search">
              <label htmlFor="location-search">Search locations</label>
              <input
                id="location-search"
                type="search"
                className="form-control"
                placeholder="Enter a store name or area..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <div className="location-city-filter">
              <label htmlFor="city-filter">Filter by city</label>
              <select
                id="city-filter"
                className="form-select"
                value={selectedCity}
                onChange={(event) => setSelectedCity(event.target.value)}
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city === 'All' ? 'All Cities' : city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="location-results-count" aria-live="polite">
            {filteredLocations.length}{' '}
            {filteredLocations.length === 1 ? 'location' : 'locations'} found
          </p>

          {/* Store Cards */}
          {filteredLocations.length > 0 ? (
            <div className="row g-4">
              {filteredLocations.map((location) => (
                <div className="col-md-6 col-lg-4" key={location.id}>
                  <LocationCard location={location} />
                </div>
              ))}
            </div>
          ) : (
            <div className="no-locations">
              <h3>No locations found</h3>
              <p>Try another store name, area, or city.</p>

              <button
                type="button"
                className="btn cbtl-button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCity('All');
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Store Information Notice */}
      <section className="location-notice">
        <div className="container">
          <h2>Need More Store Information?</h2>
          <p>
            Store availability, operating hours, and other details may
            change. Check the official CBTL Philippines store locator
            before visiting.
          </p>

          <a
            href="https://www.coffeebean.com.ph/store-locator/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            Visit CBTL Philippines →
          </a>
        </div>
      </section>
    </main>
  );
}

export default Locations;


function LocationCard({ location }) {
  return (
    <article className="location-card h-100">
      <img
        src={location.image}
        alt={`${location.name} coffee shop location`}
        className="location-card-image"
        loading="lazy"
      />

      <div className="location-card-content">
        <span className="location-type">{location.type}</span>

        <h3>{location.name}</h3>

        <p className="location-area">{location.area}</p>

        <p className="location-address">
          {location.address}
        </p>

        <a
          href="https://www.coffeebean.com.ph/store-locator/"
          target="_blank"
          rel="noopener noreferrer"
          className="location-link"
        >
          View Store Information →
        </a>
      </div>
    </article>
  );
}

export default LocationCard;

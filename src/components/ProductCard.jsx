
function ProductCard({ product }) {
  return (
    <article className="product-card h-100">
      <img
        src={product.image}
        alt={product.name}
        className="product-card-image"
        loading="lazy"
      />

      <div className="product-card-content">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-card-bottom">
          <span className="product-price">
            {product.price}
          </span>

          <span className="product-label">
            Sample Price
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;

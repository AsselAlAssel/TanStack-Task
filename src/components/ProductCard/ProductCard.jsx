import { Link } from "react-router-dom";
import { useProductCard } from "./useProductCard";

export default function ProductCard({ product }) {
  const { handleAddToCart } = useProductCard(product);

  return (
    <article className="card">
      <h3>{product.name}</h3>
      <p className="muted">{product.category}</p>
      <p className="price">${product.price}</p>
      <div className="actions block">
        <Link to={`/products/${product.id}`} className="btn">
          Details
        </Link>
        <button className="primary" onClick={handleAddToCart}>
          Add to cart
        </button>
      </div>
    </article>
  );
}

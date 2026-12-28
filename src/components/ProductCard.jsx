import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <h3>{product.name}</h3>
      <p className="muted">{product.category}</p>
      <p className="price">${product.price}</p>
      <Link to={`/products/${product.id}`}>Details</Link>
    </article>
  );
}

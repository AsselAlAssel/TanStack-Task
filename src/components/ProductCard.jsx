import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <article className="card">
      <h3>{product.name}</h3>
      <p className="muted">{product.category}</p>
      <p className="price">${product.price}</p>
      <Link to={`/products/${product.id}`}>Details</Link>{" "}
      <button onClick={() => dispatch(addToCart(product.id))}>Add to cart</button>
    </article>
  );
}

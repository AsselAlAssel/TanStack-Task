import { useAddToCart } from "../../hooks/useAddToCart";

export function useProductCard(product) {
  const addToCart = useAddToCart();

  return { handleAddToCart: () => addToCart(product.id) };
}

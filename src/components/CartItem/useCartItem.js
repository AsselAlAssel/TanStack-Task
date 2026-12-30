import { useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/client";
import { removeFromCart } from "../../store";

export function useCartItem(id) {
  const dispatch = useDispatch();

  // Same key as the details page, so it reuses the cache.
  const { data: product } = useQuery({
    queryKey: ["product", String(id)],
    queryFn: () => api.get(`/products/${id}`).then((res) => res.data),
  });

  return { product, handleRemove: () => dispatch(removeFromCart(id)) };
}

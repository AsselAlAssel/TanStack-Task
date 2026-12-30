import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/client";
import { useRemoveCartItem } from "../../hooks/useCart";

export function useCartItem(item) {
  const removeItem = useRemoveCartItem();

  // Same key as the details page, so it reuses the cache.
  const { data: product } = useQuery({
    queryKey: ["product", String(item.productId)],
    queryFn: () => api.get(`/products/${item.productId}`).then((res) => res.data),
  });

  return { product, handleRemove: () => removeItem(item.id) };
}

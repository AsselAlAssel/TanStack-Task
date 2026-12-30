import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { api } from "../api/client";

// The cart lives in the API (collection "cart": { id, userId, productId }).
const useUserId = () => useSelector((s) => s.auth.user?.id);

export function useCartItems() {
  const userId = useUserId();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["cart", userId],
    queryFn: () => api.get("/cart", { params: { userId } }).then((res) => res.data),
    enabled: !!userId, // guests have no cart
  });

  return { items, isLoading };
}

// Shared optimistic flow: update the cache now, roll back on error, resync after.
function useCartMutation({ mutationFn, update }) {
  const queryClient = useQueryClient();
  const key = ["cart", useUserId()];

  return useMutation({
    mutationFn,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData(key);
      queryClient.setQueryData(key, (old = []) => update(old, variables));
      return { previous };
    },
    onError: (_err, _variables, context) => {
      queryClient.setQueryData(key, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: key }),
  });
}

export function useAddCartItem() {
  const userId = useUserId();
  const queryClient = useQueryClient();

  const mutation = useCartMutation({
    mutationFn: (productId) =>
      api.post("/cart", { userId, productId }).then((res) => res.data),
    update: (old, productId) => [...old, { id: `temp-${productId}`, userId, productId }],
  });

  return (productId) => {
    const items = queryClient.getQueryData(["cart", userId]) ?? [];
    if (!items.some((item) => item.productId === productId)) mutation.mutate(productId);
  };
}

export function useRemoveCartItem() {
  const mutation = useCartMutation({
    mutationFn: (itemId) => api.delete(`/cart/${itemId}`),
    update: (old, itemId) => old.filter((item) => item.id !== itemId),
  });

  return (itemId) => mutation.mutate(itemId);
}

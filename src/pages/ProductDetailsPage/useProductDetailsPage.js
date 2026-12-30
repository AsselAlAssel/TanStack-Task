import { useRef } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../../api/client";
import { useAddToCart } from "../../hooks/useAddToCart";

export function useProductDetailsPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const addToCart = useAddToCart();
  const dialogRef = useRef(null);
  const isAdmin = useSelector((s) => s.auth.user?.role === "admin");

  const { data: product, isPending, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => api.get(`/products/${id}`).then((res) => res.data),
    // Show the product instantly from any cached list; it still refetches in the background.
    initialData: () =>
      queryClient
        .getQueriesData({ queryKey: ["products"] })
        .flatMap(([, list]) => list ?? [])
        .find((p) => String(p.id) === id),
  });

  const updatePrice = useMutation({
    mutationFn: (price) =>
      api.patch(`/products/${id}`, { price }).then((res) => res.data),
    onMutate: async (price) => {
      await queryClient.cancelQueries({ queryKey: ["product", id] });
      const previous = queryClient.getQueryData(["product", id]);
      queryClient.setQueryData(["product", id], (old) => ({ ...old, price }));
      return { previous };
    },
    onError: (_err, _price, context) => {
      queryClient.setQueryData(["product", id], context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["product", id] });
      queryClient.invalidateQueries({ queryKey: ["products"] }); // lists only
    },
  });

  const openDialog = () => dialogRef.current.showModal();
  const closeDialog = () => dialogRef.current.close();

  // The form uses method="dialog", so the dialog closes itself on submit.
  const handleSubmit = (e) => {
    updatePrice.mutate(Number(new FormData(e.target).get("price")));
  };

  return {
    product,
    isPending,
    isError,
    isAdmin,
    dialogRef,
    openDialog,
    closeDialog,
    handleSubmit,
    saveFailed: updatePrice.isError,
    handleAddToCart: () => addToCart(product.id),
  };
}

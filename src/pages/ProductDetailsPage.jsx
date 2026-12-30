import { useRef } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store";
import { useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const dialogRef = useRef(null);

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

  if (isPending) return <p>Loading...</p>;
  if (isError && !product) return <p>Failed to load product.</p>;

  return (
    <section>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p className="price">${product.price}</p>
      {updatePrice.isError && (
        <p className="error">Save failed, price restored.</p>
      )}
      <button onClick={() => dialogRef.current.showModal()}>Edit price</button>{" "}
      <button onClick={() => dispatch(addToCart(product.id))}>Add to cart</button>
      <dialog ref={dialogRef}>
        <form
          method="dialog"
          className="form"
          onSubmit={(e) => {
            updatePrice.mutate(Number(new FormData(e.target).get("price")));
          }}
        >
          <label>
            New price
            <input
              name="price"
              type="number"
              step="0.01"
              min="0"
              required
              defaultValue={product.price}
            />
          </label>
          <button type="submit">Save</button>
          <button type="button" onClick={() => dialogRef.current.close()}>
            Cancel
          </button>
        </form>
      </dialog>
      <p className="muted">In stock: {product.stock}</p>
    </section>
  );
}

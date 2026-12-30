import { useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();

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

  if (isPending) return <p>Loading...</p>;
  if (isError && !product) return <p>Failed to load product.</p>;

  return (
    <section>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p className="price">${product.price}</p>
      <p className="muted">In stock: {product.stock}</p>
    </section>
  );
}

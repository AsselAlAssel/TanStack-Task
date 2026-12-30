import { useMemo, useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const filters = { q: search, category: category || undefined };

  const { data: products = [], isFetching } = useQuery({
    queryKey: ["products", filters],
    queryFn: () =>
      api.get("/products", { params: filters }).then((res) => res.data),
    placeholderData: keepPreviousData, // keep old list until the new one arrives
  });

  return (
    <section>
      <h1>Products</h1>
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {["Keyboards", "Mice", "Monitors", "Headphones"].map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      {isFetching && <span> Loading...</span>}
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

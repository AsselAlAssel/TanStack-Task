import { useMemo, useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { api } from "../../api/client";

const CATEGORIES = ["Keyboards", "Mice", "Monitors", "Headphones"];

export function useProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filters = useMemo(
    () => ({ q: search, category: category || undefined }),
    [search, category],
  );

  const { data: products = [], isFetching } = useQuery({
    queryKey: ["products", filters],
    queryFn: () =>
      api.get("/products", { params: filters }).then((res) => res.data),
    placeholderData: keepPreviousData, // keep old list until the new one arrives
  });

  return {
    products,
    isFetching,
    search,
    setSearch,
    category,
    setCategory,
    categories: CATEGORIES,
  };
}

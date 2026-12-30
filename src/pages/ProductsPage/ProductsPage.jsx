import ProductCard from "../../components/ProductCard";
import { useProductsPage } from "./useProductsPage";

export default function ProductsPage() {
  const {
    products,
    isFetching,
    search,
    setSearch,
    category,
    setCategory,
    categories,
  } = useProductsPage();

  return (
    <section>
      <h1>Products</h1>
      <div className="toolbar">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {isFetching && <span className="muted">Loading...</span>}
      </div>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

import { useProductDetailsPage } from "./useProductDetailsPage";

export default function ProductDetailsPage() {
  const {
    product,
    isPending,
    isError,
    isAdmin,
    dialogRef,
    openDialog,
    closeDialog,
    handleSubmit,
    saveFailed,
    handleAddToCart,
  } = useProductDetailsPage();

  if (isPending) return <p>Loading...</p>;
  if (isError && !product) return <p className="error">Failed to load product.</p>;

  return (
    <section>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p className="price">${product.price}</p>
      <p className="muted">In stock: {product.stock}</p>
      {saveFailed && <p className="error">Save failed, price restored.</p>}
      <div className="actions">
        {isAdmin && <button onClick={openDialog}>Edit price</button>}
        <button className="primary" onClick={handleAddToCart}>
          Add to cart
        </button>
      </div>

      {isAdmin && (
        <dialog ref={dialogRef}>
          <form method="dialog" className="form" onSubmit={handleSubmit}>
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
            <div className="actions">
              <button type="submit" className="primary">
                Save
              </button>
              <button type="button" onClick={closeDialog}>
                Cancel
              </button>
            </div>
          </form>
        </dialog>
      )}
    </section>
  );
}

import { createContext, useContext, useMemo, useState } from 'react';
import { initialProducts } from './products.js';

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);

  const value = useMemo(
    () => ({
      products,
      addProduct: (p) =>
        setProducts((prev) => [{ ...p, id: Math.max(0, ...prev.map((x) => x.id)) + 1 }, ...prev]),
      updateProduct: (id, patch) =>
        setProducts((prev) => prev.map((x) => (x.id === id ? { ...x, ...patch } : x))),
      deleteProduct: (id) => setProducts((prev) => prev.filter((x) => x.id !== id)),
    }),
    [products]
  );

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used within ProductsProvider');
  return ctx;
}

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api.js";
import ProductCard from "../components/products/ProductCard.jsx";
import ProductFilters from "../components/products/ProductFilters.jsx";

const useQuery = () => new URLSearchParams(useLocation().search);

const ProductList = () => {
  const query = useQuery();
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 12 });
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    const params = Object.fromEntries(query.entries());
    const res = await api.get("/products", { params });
    setProducts(res.data.products);
    setMeta({
      total: res.data.total,
      page: res.data.page,
      limit: res.data.limit,
    });
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useLocation().search]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-[260px,1fr] gap-6">
      <aside className="hidden md:block">
        <ProductFilters />
      </aside>

      <section>
        <header className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold">Products</h1>
          <p className="text-xs text-slate-500">
            {meta.total} items found
          </p>
        </header>
        {loading ? (
          <p className="text-sm text-slate-500">Loading...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductList;

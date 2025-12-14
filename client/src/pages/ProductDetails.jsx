import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api.js";
import { useCart } from "../context/CartContext.jsx";
import RatingStars from "../components/ui/RatingStars.jsx";
import ProductCard from "../components/products/ProductCard.jsx";

const ProductDetails = () => {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const load = async () => {
      const res = await api.get(`/products/${slug}`);
      setProduct(res.data);
      setSelectedImage(res.data.images[0]);
      // Simple related: same category
      const relatedRes = await api.get("/products", {
        params: { category: res.data.category, limit: 4 },
      });
      setRelated(
        relatedRes.data.products.filter((p) => p._id !== res.data._id)
      );
    };
    load();
  }, [slug]);

  if (!product) return <p className="px-4 py-8 text-sm">Loading...</p>;

  const priceAfterDiscount =
    product.price * (1 - (product.discountPercent || 0) / 100);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-[minmax(0,1.2fr),minmax(0,1fr)] gap-8">
      <section>
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
          <img
            src={selectedImage}
            alt={product.name}
            className="w-full h-72 object-cover cursor-zoom-in"
          />
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {product.images.map((img) => (
            <button
              key={img}
              onClick={() => setSelectedImage(img)}
              className={`h-16 w-16 border rounded-md overflow-hidden ${
                selectedImage === img
                  ? "border-primary"
                  : "border-slate-200 dark:border-slate-700"
              }`}
            >
              <img
                src={img}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </section>

      <section>
        <h1 className="text-xl font-semibold mb-1">{product.name}</h1>
        <RatingStars
          value={product.ratingAverage}
          count={product.ratingCount}
        />
        <div className="flex items-baseline gap-3 mt-2">
          <span className="text-2xl font-bold">
            ₹{priceAfterDiscount.toFixed(0)}
          </span>
          {product.discountPercent > 0 && (
            <>
              <span className="text-sm line-through text-slate-400">
                ₹{product.price.toFixed(0)}
              </span>
              <span className="text-sm text-green-600">
                {product.discountPercent}% off
              </span>
            </>
          )}
        </div>
        <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
          {product.description}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
          {product.specs &&
            Object.entries(product.specs).map(([k, v]) => (
              <div key={k}>
                <dt className="font-medium text-slate-600 dark:text-slate-400">
                  {k}
                </dt>
                <dd>{v}</dd>
              </div>
            ))}
        </dl>

        <p className="mt-3 text-sm">
          {product.stock > 0 ? (
            <span className="text-green-600">In stock</span>
          ) : (
            <span className="text-red-600">Out of stock</span>
          )}
        </p>

        <div className="mt-4 flex items-center gap-3">
          <label className="text-xs">
            Qty
            <input
              type="number"
              min="1"
              max={product.stock}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="ml-2 w-16 border rounded px-2 py-1 text-xs"
            />
          </label>

          <button
            onClick={() => addItem(product, qty)}
            className="px-4 py-2 text-sm rounded bg-primary text-white"
            disabled={product.stock <= 0}
          >
            Add to cart
          </button>
          <button
            className="px-4 py-2 text-sm rounded border"
            disabled={product.stock <= 0}
          >
            Buy now
          </button>
        </div>
      </section>

      <section className="md:col-span-2 mt-8">
        <h2 className="text-lg font-semibold mb-3">Customer reviews</h2>
        <p className="text-sm text-slate-500">
          Review list and form can be added here with moderation controls.
        </p>
      </section>

      {related.length > 0 && (
        <section className="md:col-span-2 mt-4">
          <h2 className="text-lg font-semibold mb-3">
            Related products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;

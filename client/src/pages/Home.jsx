import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ProductCard from "../components/products/ProductCard.jsx";
import { useEffect, useState } from "react";
import api from "../services/api.js";

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/products?isFeatured=true&limit=8");
        setFeatured(res.data.products || []);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-surface-light to-white dark:from-black dark:to-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Modern, secure, and fast shopping experience.
            </motion.h1>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mb-6">
              Discover curated collections, exclusive offers, and seamless checkout
              across all your devices.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                className="px-4 py-2 rounded-md bg-primary text-white text-sm font-medium"
              >
                Shop now
              </Link>
              <Link
                to="/offers"
                className="px-4 py-2 rounded-md border text-sm"
              >
                View offers
              </Link>
            </div>
          </div>
          <motion.div
            className="relative h-64 md:h-80 rounded-3xl bg-cover bg-center shadow-lg"
            style={{
              backgroundImage:
                "url('https://images.pexels.com/photos/5632405/pexels-photo-5632405.jpeg?auto=compress&w=800')",
            }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-black/30 to-transparent rounded-3xl" />
            <div className="absolute bottom-4 left-4 text-white">
              <p className="text-xs uppercase tracking-widest">Limited time</p>
              <p className="text-lg font-semibold">Up to 40% off</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <header className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Featured products</h2>
          <Link
            to="/products"
            className="text-xs text-primary hover:underline"
          >
            View all
          </Link>
        </header>

        {loading ? (
          <p className="text-sm text-slate-500">Loading...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-surface-light dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <h3 className="font-medium mb-1">Fast delivery</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Choose from multiple delivery options and track your order in real time.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-1">Secure payments</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Pay safely with cards, UPI, net banking, wallets, or cash on delivery.
            </p>
          </div>
          <div>
            <h3 className="font-medium mb-1">Easy returns</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Simple return and refund policies for a worry‑free shopping experience.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

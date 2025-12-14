// client/src/pages/Wishlist.jsx
// Wishlist page: shows saved products for the logged-in user.

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import ProductCard from "../components/products/ProductCard.jsx";

const Wishlist = () => {
  const { user } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load wishlist products from backend
  const loadWishlist = async () => {
    try {
      const res = await api.get("/users/wishlist");
      setProducts(res.data.products || []);
    } catch (err) {
      console.error("Failed to load wishlist", err);
    } finally {
      setLoading(false);
    }
  };

  // Remove a product from wishlist
  const removeFromWishlist = async (productId) => {
    try {
      await api.delete(`/users/wishlist/${productId}`);
      setProducts((prev) => prev.filter((p) => p._id !== productId));
    } catch (err) {
      console.error("Failed to remove from wishlist", err);
    }
  };

  // Move a product from wishlist to cart
  const moveToCart = async (product) => {
    addItem(product, 1);
    await removeFromWishlist(product._id);
    navigate("/cart");
  };

  useEffect(() => {
    if (user) {
      loadWishlist();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 text-sm">
        <p className="mb-3">You need to be logged in to see your wishlist.</p>
        <Link to="/login" className="text-primary">
          Go to login
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 text-sm">
        Loading wishlist...
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 text-sm">
        <h1 className="text-xl font-semibold mb-2">Your wishlist is empty</h1>
        <p className="mb-3 text-slate-500">
          Save products you like and access them anytime.
        </p>
        <Link to="/products" className="text-primary">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold">My wishlist</h1>
          <p className="text-xs text-slate-500">
            {products.length} saved item{products.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link to="/products" className="text-xs text-primary">
          Continue shopping
        </Link>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <div key={product._id} className="relative group">
            <ProductCard product={product} />
            <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => removeFromWishlist(product._id)}
                className="text-[10px] px-2 py-1 rounded bg-white/90 text-red-500 border border-red-200"
              >
                Remove
              </button>
              <button
                onClick={() => moveToCart(product)}
                className="text-[10px] px-2 py-1 rounded bg-primary text-white"
              >
                Move to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;

import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useCart } from "../../context/CartContext.jsx";
import { useState } from "react";
import logo from "../../assets/logo.svg";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);

  const onSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(query)}`);
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-30 bg-white/70 dark:bg-black/70 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-2 rounded border border-slate-300 dark:border-slate-600"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            ☰
          </button>
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Brand Logo" className="h-8 w-8" />
            <span className="font-semibold tracking-tight">ShopModern</span>
          </Link>
        </div>

        <form
          onSubmit={onSearch}
          className="hidden md:flex flex-1 mx-4 max-w-md"
          role="search"
        >
          <input
            type="search"
            placeholder="Search products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-l-md border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900"
          />
          <button
            type="submit"
            className="rounded-r-md bg-primary text-white px-4 text-sm font-medium"
          >
            Search
          </button>
        </form>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-slate-300 dark:border-slate-700 text-xs"
            aria-label="Toggle dark mode"
          >
            🌓
          </button>

          {user ? (
            <>
              <NavLink
                to="/account"
                className="text-sm hover:text-primary font-medium"
              >
                Hi, {user.name.split(" ")[0]}
              </NavLink>
              <button
                onClick={logout}
                className="hidden md:inline text-xs border px-2 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="hidden md:flex gap-2 text-sm">
              <NavLink to="/login" className="hover:text-primary">
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="px-3 py-1 rounded bg-primary text-white"
              >
                Sign up
              </NavLink>
            </div>
          )}

          <NavLink
            to="/cart"
            className="relative flex items-center gap-1 text-sm"
            aria-label={`Cart with ${itemCount} items`}
          >
            🛒
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
                {itemCount}
              </span>
            )}
          </NavLink>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-black">
          <div className="px-4 py-3 flex flex-col gap-2">
            <form onSubmit={onSearch} className="flex" role="search">
              <input
                type="search"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 rounded-l-md border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-900"
              />
              <button
                type="submit"
                className="rounded-r-md bg-primary text-white px-4 text-sm font-medium"
              >
                Go
              </button>
            </form>
            <NavLink to="/products">All Products</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/faq">FAQ</NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

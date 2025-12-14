import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import RatingStars from "../ui/RatingStars.jsx";

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const priceAfterDiscount =
    product.price * (1 - (product.discountPercent || 0) / 100);

  return (
    <article className="group border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900 flex flex-col">
      <Link to={`/products/${product.slug}`} className="relative">
        <img
          src={product.images[0]}
          alt={product.name}
          className="h-40 w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
        {product.discountPercent > 0 && (
          <span className="absolute top-2 left-2 text-[10px] bg-red-500 text-white px-2 py-0.5 rounded-full">
            -{product.discountPercent}%
          </span>
        )}
      </Link>
      <div className="p-3 flex flex-col gap-1 flex-1">
        <Link
          to={`/products/${product.slug}`}
          className="text-xs font-medium line-clamp-2 hover:text-primary"
        >
          {product.name}
        </Link>
        <RatingStars value={product.ratingAverage} count={product.ratingCount} />
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold">
            ₹{priceAfterDiscount.toFixed(0)}
          </span>
          {product.discountPercent > 0 && (
            <span className="text-[11px] line-through text-slate-400">
              ₹{product.price.toFixed(0)}
            </span>
          )}
        </div>
        <button
          onClick={() => addItem(product, 1)}
          className="mt-2 text-xs px-3 py-1 rounded bg-primary text-white"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;

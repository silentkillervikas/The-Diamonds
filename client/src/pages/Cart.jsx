import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const Cart = () => {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const navigate = useNavigate();

  const tax = subtotal * 0.18;
  const discount = 0;
  const total = subtotal + tax - discount;

  if (!items.length) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-xl font-semibold mb-2">Your cart is empty</h1>
        <Link to="/products" className="text-sm text-primary">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-[minmax(0,1.5fr),minmax(0,1fr)] gap-6">
      <section>
        <h1 className="text-xl font-semibold mb-4">Shopping cart</h1>
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.productId}
              className="flex gap-3 border border-slate-200 dark:border-slate-800 rounded-lg p-3"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 rounded object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-medium line-clamp-2">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500 mt-1">₹{item.price}</p>
                <div className="mt-2 flex items-center gap-3 text-xs">
                  <label>
                    Qty
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) =>
                        updateQty(item.productId, Number(e.target.value))
                      }
                      className="ml-2 w-16 border rounded px-2 py-1"
                    />
                  </label>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="text-red-500"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 h-fit">
        <h2 className="text-sm font-semibold mb-3">Price summary</h2>
        <dl className="space-y-1 text-xs">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>₹{subtotal.toFixed(0)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Tax (18%)</dt>
            <dd>₹{tax.toFixed(0)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Discounts</dt>
            <dd>- ₹{discount.toFixed(0)}</dd>
          </div>
          <div className="flex justify-between font-semibold pt-2 border-t border-slate-200 dark:border-slate-700 mt-2">
            <dt>Total</dt>
            <dd>₹{total.toFixed(0)}</dd>
          </div>
        </dl>
        <button
          onClick={() => navigate("/checkout")}
          className="mt-4 w-full text-sm px-4 py-2 rounded bg-primary text-white"
        >
          Proceed to checkout
        </button>
      </aside>
    </div>
  );
};

export default Cart;

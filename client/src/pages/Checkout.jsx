import { useForm } from "react-hook-form";
import api from "../services/api.js";
import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm({
    defaultValues: {
      shipping: {},
      billingSame: true,
      paymentMethod: "card",
    },
  });

  const tax = subtotal * 0.18;
  const discount = 0;
  const total = subtotal + tax - discount;

  const onSubmit = async (data) => {
    const payload = {
      items,
      shippingAddress: data.shipping,
      billingAddress: data.billingSame ? data.shipping : data.billing,
      paymentMethod: data.paymentMethod,
    };
    const res = await api.post("/orders", payload);
    clear();
    navigate(`/order-success/${res.data.orderId}`);
  };

  if (!items.length) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 text-sm">
        Your cart is empty.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-[minmax(0,1.4fr),minmax(0,1fr)] gap-6"
    >
      <section className="space-y-6">
        <div>
          <h1 className="text-xl font-semibold mb-3">Checkout</h1>
        </div>

        <fieldset className="border border-slate-200 dark:border-slate-800 rounded-lg p-4">
          <legend className="text-sm font-semibold px-1">
            Shipping address
          </legend>
          <div className="grid md:grid-cols-2 gap-3 text-xs">
            <label className="flex flex-col gap-1">
              Full name
              <input
                {...register("shipping.fullName", { required: true })}
                className="border rounded px-2 py-1"
              />
            </label>
            <label className="flex flex-col gap-1">
              Phone
              <input
                {...register("shipping.phone", { required: true })}
                className="border rounded px-2 py-1"
              />
            </label>
            <label className="flex flex-col gap-1 md:col-span-2">
              Address line 1
              <input
                {...register("shipping.line1", { required: true })}
                className="border rounded px-2 py-1"
              />
            </label>
            <label className="flex flex-col gap-1 md:col-span-2">
              Address line 2
              <input
                {...register("shipping.line2")}
                className="border rounded px-2 py-1"
              />
            </label>
            <label className="flex flex-col gap-1">
              City
              <input
                {...register("shipping.city", { required: true })}
                className="border rounded px-2 py-1"
              />
            </label>
            <label className="flex flex-col gap-1">
              State
              <input
                {...register("shipping.state", { required: true })}
                className="border rounded px-2 py-1"
              />
            </label>
            <label className="flex flex-col gap-1">
              Postal code
              <input
                {...register("shipping.postalCode", { required: true })}
                className="border rounded px-2 py-1"
              />
            </label>
            <label className="flex flex-col gap-1">
              Country
              <input
                {...register("shipping.country", { required: true })}
                className="border rounded px-2 py-1"
              />
            </label>
          </div>
        </fieldset>

        <fieldset className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 text-xs">
          <legend className="text-sm font-semibold px-1">
            Payment method
          </legend>
          <div className="grid md:grid-cols-2 gap-3">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="card"
                {...register("paymentMethod")}
              />
              Credit / Debit card
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="upi" {...register("paymentMethod")} />
              UPI
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="netbanking"
                {...register("paymentMethod")}
              />
              Net banking
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="wallet"
                {...register("paymentMethod")}
              />
              Wallets
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="cod" {...register("paymentMethod")} />
              Cash on delivery
            </label>
          </div>
        </fieldset>
      </section>

      <aside className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 h-fit text-xs">
        <h2 className="text-sm font-semibold mb-3">Order summary</h2>
        <ul className="space-y-2 mb-3 max-h-48 overflow-auto">
          {items.map((i) => (
            <li key={i.productId} className="flex justify-between gap-2">
              <span className="line-clamp-1">{i.name}</span>
              <span>
                {i.qty} x ₹{i.price.toFixed(0)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="space-y-1">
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
          type="submit"
          className="mt-4 w-full px-4 py-2 rounded bg-primary text-white text-sm"
        >
          Place order
        </button>
      </aside>
    </form>
  );
};

export default Checkout;

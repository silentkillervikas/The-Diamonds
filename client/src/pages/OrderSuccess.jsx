// client/src/pages/OrderSuccess.jsx
// Order confirmation page shown after successful checkout.

import { Link, useParams } from "react-router-dom";

const OrderSuccess = () => {
  const { id } = useParams(); // order ID from /order-success/:id

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 bg-white dark:bg-slate-900 shadow-sm text-sm">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="h-14 w-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <span className="text-2xl">✔</span>
          </div>

          <h1 className="text-xl md:text-2xl font-semibold">
            Thank you for your order!
          </h1>
          <p className="text-slate-500">
            Your order has been placed successfully. A confirmation email will
            be sent to you shortly with the order details.
          </p>

          {id && (
            <div className="mt-1 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded px-3 py-2 w-full max-w-xs">
              <p className="text-slate-500">Order ID</p>
              <p className="font-mono text-[11px] break-all">{id}</p>
            </div>
          )}

          <div className="mt-4 w-full text-left space-y-2">
            <h2 className="text-xs font-semibold text-slate-500 uppercase">
              What happens next?
            </h2>
            <ul className="list-disc list-inside text-xs text-slate-500 space-y-1">
              <li>We are processing your order and will prepare it for shipment.</li>
              <li>You will receive updates about shipping and delivery by email or SMS.</li>
              <li>You can view the full order details in your account at any time.</li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 w-full">
            <Link
              to="/account"
              className="px-4 py-2 rounded-md bg-primary text-white text-xs font-medium"
            >
              View my orders
            </Link>
            <Link
              to="/products"
              className="px-4 py-2 rounded-md border border-slate-300 dark:border-slate-600 text-xs"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;

// client/src/pages/Shipping.jsx
// Shipping Policy page (content placeholder, not legal advice).

const Shipping = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-sm leading-relaxed">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Shipping Policy</h1>
        <p className="text-slate-500">
          This page explains how orders are processed, shipped, and delivered.
          Please review it before placing an order.
        </p>
      </header>

      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold mb-1">
            1. Order processing time
          </h2>
          <p>
            Orders are typically processed within X–Y business days after
            payment is confirmed, excluding weekends and public holidays. During
            peak seasons or promotional events, processing times may be longer.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold mb-1">
            2. Shipping methods &amp; delivery times
          </h2>
          <p>
            We offer standard and expedited shipping options. Estimated delivery
            time and carrier details are shown at checkout based on your
            address, selected shipping method, and product availability.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold mb-1">3. Shipping fees</h2>
          <p>
            Shipping costs are calculated at checkout and may depend on order
            value, weight, shipping method, and destination. From time to time,
            we may offer free or discounted shipping as part of promotions or
            campaigns.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold mb-1">
            4. Shipping destinations
          </h2>
          <p>
            We currently ship to selected pin codes / regions / countries as
            indicated during checkout. Some locations may be excluded due to
            carrier limitations, customs restrictions, or service availability.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold mb-1">
            5. Order tracking &amp; updates
          </h2>
          <p>
            Once your order has been dispatched, you will receive an email or
            SMS with tracking details, where available. You can use this
            information to follow the progress of your shipment with the
            designated carrier.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold mb-1">
            6. Delays and failed deliveries
          </h2>
          <p>
            Delivery times are estimates and may be affected by factors beyond
            our control, such as carrier delays, weather conditions, or customs
            inspections. If a delivery attempt fails due to an incorrect address
            or repeated missed deliveries, the order may be returned to us and
            additional reshipping charges may apply.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold mb-1">
            7. Damaged or missing items
          </h2>
          <p>
            Please inspect your order upon delivery and contact us promptly if
            any items are missing, damaged, or incorrect. We may request photos
            or additional information to investigate and resolve the issue.
          </p>
        </div>

        <div>
          <h2 className="text-base font-semibold mb-1">
            8. Changes to this policy
          </h2>
          <p>
            We may update this Shipping Policy periodically. Any changes will be
            posted on this page with an updated &quot;Last updated&quot; date.
            Continued use of the website after changes are published constitutes
            acceptance of the revised policy.
          </p>
        </div>

        <p className="text-xs text-slate-500 mt-6">
          This page is provided for general informational purposes only and does
          not constitute legal advice. Please customise the details (processing
          times, regions, fees, carriers, etc.) to match your actual shipping
          practices and consult a professional if needed.
        </p>
      </section>
    </div>
  );
};

export default Shipping;

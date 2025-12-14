// client/src/pages/FAQ.jsx
// Frequently Asked Questions page (static content you can customize).

const FAQ = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-sm leading-relaxed">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">
          Frequently Asked Questions
        </h1>
        <p className="text-slate-500">
          Find quick answers to common questions about orders, shipping,
          payments, and returns.
        </p>
      </header>

      <section className="space-y-6">
        {/* Orders */}
        <div>
          <h2 className="text-base font-semibold mb-2">Orders</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-medium">
                How can I track my order?
              </h3>
              <p>
                Once your order is shipped, you&apos;ll receive an email or SMS
                with a tracking link. You can also view the current status and
                tracking details in the “My Orders” section of your account.
              </p>
            </div>
            <div>
              <h3 className="font-medium">
                Can I change or cancel my order after placing it?
              </h3>
              <p>
                Order changes or cancellations may be possible if your order has
                not yet been processed or shipped. Please contact our support
                team as soon as possible with your order number to check the
                available options.
              </p>
            </div>
          </div>
        </div>

        {/* Shipping */}
        <div>
          <h2 className="text-base font-semibold mb-2">Shipping</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-medium">
                What are the available shipping options?
              </h3>
              <p>
                We offer standard and, in selected areas, expedited shipping.
                Available options, estimated delivery times, and fees are shown
                at checkout based on your delivery address.
              </p>
            </div>
            <div>
              <h3 className="font-medium">
                Do you ship to my location?
              </h3>
              <p>
                Shipping availability depends on your pin code or region. Enter
                your address at checkout to see if we currently deliver to your
                area.
              </p>
            </div>
          </div>
        </div>

        {/* Payments */}
        <div>
          <h2 className="text-base font-semibold mb-2">Payments</h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-medium">
                Which payment methods do you accept?
              </h3>
              <p>
                We support major credit and debit cards, UPI, net banking,
                select wallets, and cash on delivery where available. Options
                may vary depending on your location and order value.
              </p>
            </div>
            <div>
              <h3 className="font-medium">
                Is my payment information secure?
              </h3>
              <p>
                Payments are processed via trusted payment gateways using
                industry-standard encryption. Your full card details are handled
                securely by the gateway and are not stored on our servers.
              </p>
            </div>
          </div>
        </div>

        {/* Returns & refunds */}
        <div>
          <h2 className="text-base font-semibold mb-2">
            Returns &amp; refunds
          </h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-medium">
                What is your return policy?
              </h3>
              <p>
                We accept returns for eligible items within a limited period
                after delivery, provided they are in unused condition with all
                tags and packaging intact. Please review our Return &amp; Refund
                Policy page for full details.
              </p>
            </div>
            <div>
              <h3 className="font-medium">
                How long does it take to receive my refund?
              </h3>
              <p>
                Once we receive and inspect your return, approved refunds are
                typically processed within a few business days, depending on
                your payment method and bank processing times.
              </p>
            </div>
          </div>
        </div>

        {/* Account & other */}
        <div>
          <h2 className="text-base font-semibold mb-2">
            Account &amp; other questions
          </h2>
          <div className="space-y-3">
            <div>
              <h3 className="font-medium">
                Do I need an account to place an order?
              </h3>
              <p>
                You can usually browse products without an account, but creating
                one helps you track orders, save addresses, and manage your
                wishlist. Some features may only be available to registered
                users.
              </p>
            </div>
            <div>
              <h3 className="font-medium">
                How can I contact customer support?
              </h3>
              <p>
                If you can&apos;t find an answer here, please visit our Contact
                Us page to reach our support team by email or through the
                contact form.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;

const EXPLORE_LINKS = [
  { label: "All products", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "Why Bazarly", href: "#perks" },
];

const PAYMENTS = ["UPI", "Visa", "Mastercard", "RuPay", "Net banking", "Cash on delivery"];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid" data-reveal>
        <div className="footer-brand">
          <a href="#top" className="brand brand-light" aria-label="Bazarly home">
            <span className="brand-mark" aria-hidden="true">
              B
            </span>
            <span className="brand-word">bazarly</span>
          </a>
          <p>
            A small-batch bazaar for everyday essentials. Built in India, shipped
            from Pune, loved in 19,000+ pincodes.
          </p>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            {EXPLORE_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Bazarly Retail Pvt. Ltd. All rights reserved.</p>
        <ul className="payment-list" aria-label="Accepted payment methods">
          {PAYMENTS.map((method) => (
            <li key={method}>{method}</li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

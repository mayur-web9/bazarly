import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Check, MapPin, ShoppingBag, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useModal } from "../hooks/useModal";
import {
  EMPTY_ADDRESS,
  createOrderId,
  parseAddress,
  type AddressErrors,
  type AddressField,
  type AddressFields,
} from "../lib/checkout";
import { formatINR } from "../lib/format";

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FieldConfig {
  name: AddressField;
  label: string;
  placeholder: string;
  type?: "text" | "tel";
  inputMode?: "text" | "tel" | "numeric";
  autoComplete: string;
  maxLength: number;
}

/** Field order also sets the focus order for the first invalid field. */
const ADDRESS_FIELDS: FieldConfig[] = [
  {
    name: "fullName",
    label: "Full name",
    placeholder: "Aarav Sharma",
    autoComplete: "name",
    maxLength: 60,
  },
  {
    name: "phone",
    label: "Mobile number",
    placeholder: "98765 43210",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    maxLength: 15,
  },
  {
    name: "addressLine",
    label: "Street address",
    placeholder: "House no., street, area",
    autoComplete: "street-address",
    maxLength: 120,
  },
  {
    name: "pincode",
    label: "PIN code",
    placeholder: "400001",
    inputMode: "numeric",
    autoComplete: "postal-code",
    maxLength: 6,
  },
  {
    name: "city",
    label: "City",
    placeholder: "Mumbai",
    autoComplete: "address-level2",
    maxLength: 40,
  },
  {
    name: "state",
    label: "State",
    placeholder: "Maharashtra",
    autoComplete: "address-level1",
    maxLength: 40,
  },
];

interface PlacedOrder {
  id: string;
  address: AddressFields;
  items: { id: string; name: string; qty: number; lineTotal: number }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export function Checkout({ isOpen, onClose }: CheckoutProps) {
  const { entries, subtotal, deliveryFee, total, clearCart } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const inputRefs = useRef<Partial<Record<AddressField, HTMLInputElement | null>>>({});
  const [fields, setFields] = useState<AddressFields>(EMPTY_ADDRESS);
  const [errors, setErrors] = useState<AddressErrors>({});
  const [order, setOrder] = useState<PlacedOrder | null>(null);

  useModal(isOpen, onClose, closeRef);

  useEffect(() => {
    if (!isOpen) return;
    setFields(EMPTY_ADDRESS);
    setErrors({});
    setOrder(null);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (name: AddressField, value: string) => {
    const next = { ...fields, [name]: value };
    setFields(next);
    if (Object.keys(errors).length > 0) setErrors(parseAddress(next).errors);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { address, errors: nextErrors } = parseAddress(fields);
    setErrors(nextErrors);

    const firstBad = ADDRESS_FIELDS.find((field) => nextErrors[field.name]);
    if (firstBad) {
      inputRefs.current[firstBad.name]?.focus();
      return;
    }

    clearCart();
    setOrder({
      id: createOrderId(),
      address,
      items: entries.map(({ product, qty }) => ({
        id: product.id,
        name: product.name,
        qty,
        lineTotal: product.price * qty,
      })),
      subtotal,
      deliveryFee,
      total,
    });
  };

  return (
    <div className="checkout-layer">
      <div className="checkout-overlay" onClick={onClose} aria-hidden="true" />

      <section
        className="checkout-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
      >
        <header className="checkout-head">
          <div>
            <p className="checkout-kicker">Checkout · demo only</p>
            <h2 id="checkout-title">{order ? "Order placed" : "Delivery address"}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close checkout"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {order ? (
          <div className="checkout-success">
            <span className="success-icon" aria-hidden="true">
              <Check size={30} />
            </span>
            <h3>Thank you, {order.address.fullName.split(" ")[0]}!</h3>
            <p className="checkout-order-id">Demo order {order.id}</p>
            <p className="checkout-success-note">
              This is a demo order. No payment was taken and nothing will ship.
            </p>

            <div className="success-card">
              <div>
                <h4>
                  <MapPin size={15} aria-hidden="true" /> Delivery address
                </h4>
                <p>
                  {order.address.fullName}
                  <br />
                  {order.address.addressLine}
                  <br />
                  {order.address.city}, {order.address.state} {order.address.pincode}
                  <br />
                  Phone: {order.address.phone}
                </p>
              </div>

              <div>
                <h4>
                  <ShoppingBag size={15} aria-hidden="true" /> Items
                </h4>
                <ul className="success-items">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      <span>
                        {item.name} × {item.qty}
                      </span>
                      <strong>{formatINR(item.lineTotal)}</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="cart-summary success-summary">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatINR(order.subtotal)}</dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>{order.deliveryFee === 0 ? "Free" : formatINR(order.deliveryFee)}</dd>
                </div>
                <div className="cart-total-row">
                  <dt>Total</dt>
                  <dd>{formatINR(order.total)}</dd>
                </div>
              </dl>
            </div>

            <button type="button" className="btn btn-primary" onClick={onClose}>
              Continue shopping
            </button>
          </div>
        ) : (
          <form className="checkout-form" noValidate onSubmit={handleSubmit}>
            <div className="checkout-body">
              <div className="checkout-fields">
                {ADDRESS_FIELDS.map((field) => {
                  const error = errors[field.name];
                  const errorId = `checkout-${field.name}-error`;
                  return (
                    <div key={field.name} className={`field field-${field.name}`}>
                      <label htmlFor={`checkout-${field.name}`}>{field.label}</label>
                      <input
                        ref={(node) => {
                          inputRefs.current[field.name] = node;
                        }}
                        id={`checkout-${field.name}`}
                        name={field.name}
                        type={field.type ?? "text"}
                        inputMode={field.inputMode}
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        maxLength={field.maxLength}
                        value={fields[field.name]}
                        onChange={(event) => handleChange(field.name, event.target.value)}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={error ? errorId : undefined}
                        required
                      />
                      {error && (
                        <p className="field-error" id={errorId}>
                          {error}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <aside className="checkout-summary" aria-label="Order summary">
                <h3>Order summary</h3>
                <ul className="checkout-items">
                  {entries.map(({ product, qty }) => (
                    <li key={product.id} className="checkout-item">
                      <span className="checkout-item-name">
                        {product.name} <span className="checkout-item-qty">× {qty}</span>
                      </span>
                      <strong>{formatINR(product.price * qty)}</strong>
                    </li>
                  ))}
                </ul>

                <dl className="cart-summary">
                  <div>
                    <dt>Subtotal</dt>
                    <dd>{formatINR(subtotal)}</dd>
                  </div>
                  <div>
                    <dt>Delivery</dt>
                    <dd>{deliveryFee === 0 ? "Free" : formatINR(deliveryFee)}</dd>
                  </div>
                  <div className="cart-total-row">
                    <dt>Total</dt>
                    <dd>{formatINR(total)}</dd>
                  </div>
                </dl>

                <p className="checkout-demo-note">
                  Demo only. No payment is taken and no card details are asked.
                </p>

                <div className="checkout-actions">
                  <button type="submit" className="btn btn-primary btn-checkout">
                    Place order · {formatINR(total)}
                  </button>
                  <button type="button" className="checkout-back" onClick={onClose}>
                    <ArrowLeft size={15} aria-hidden="true" /> Back to bag
                  </button>
                </div>
              </aside>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

import { MapPin, RotateCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";

const OFFERS = [
  { icon: Sparkles, text: "Fresh drops every Friday" },
  { icon: Truck, text: "Free delivery from ₹499" },
  { icon: RotateCcw, text: "7-day easy returns" },
  { icon: ShieldCheck, text: "Secure UPI and card payments" },
  { icon: MapPin, text: "Loved in 19,000+ pincodes" },
];

function OfferList({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-list" aria-hidden={hidden || undefined}>
      {OFFERS.map(({ icon: Icon, text }) => (
        <li key={text}>
          <Icon size={16} aria-hidden="true" />
          {text}
          <span className="marquee-star" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Scrolling offer strip under the hero. Stops on hover and for reduced motion. */
export function Marquee() {
  return (
    <div className="marquee" aria-label="Store offers">
      <div className="marquee-track">
        <OfferList />
        <OfferList hidden />
      </div>
    </div>
  );
}

import { MessageCircle, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const PERKS = [
  {
    icon: Truck,
    title: "48-hour dispatch",
    text: "Packed the same day from our Pune studio.",
  },
  {
    icon: RotateCcw,
    title: "7-day returns",
    text: "Changed your mind? Send it back, no drama.",
  },
  {
    icon: ShieldCheck,
    title: "Secure payments",
    text: "UPI, cards and cash on delivery, all protected.",
  },
  {
    icon: MessageCircle,
    title: "Real human support",
    text: "Chat with our team from 9 am to 9 pm IST.",
  },
];

export function Perks() {
  return (
    <section className="perks" id="perks" aria-label="Why shop with Bazarly">
      <div className="container perks-grid" data-reveal>
        {PERKS.map(({ icon: Icon, title, text }) => (
          <div className="perk" key={title}>
            <span className="perk-icon" aria-hidden="true">
              <Icon size={20} />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

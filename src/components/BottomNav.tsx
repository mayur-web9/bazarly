import { LayoutGrid, Sparkles, Store, type LucideIcon } from "lucide-react";

interface NavTab {
  label: string;
  href: string;
  icon: LucideIcon;
}

const TABS: NavTab[] = [
  { label: "Shop all", href: "#products", icon: Store },
  { label: "Categories", href: "#categories", icon: LayoutGrid },
  { label: "Why Bazarly", href: "#perks", icon: Sparkles },
];

/** Bottom tab bar shown only on small screens. */
export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Quick links">
      {TABS.map(({ label, href, icon: Icon }) => (
        <a key={href} href={href} className="bottom-nav-tab">
          <Icon size={20} aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}

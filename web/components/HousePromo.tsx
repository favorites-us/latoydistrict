"use client";

import { ArrowUpRight } from "lucide-react";
import { track } from "@/lib/analytics";
import { housePromo, type PromoPlacement } from "@/lib/house-promo";
import type { Locale } from "@/lib/i18n";

export default function HousePromo({ locale, placement }: { locale: Locale; placement: PromoPlacement }) {
  const { target, href, logo, eyebrow, title, body, cta } = housePromo(locale, placement);
  return (
    <aside className={`house-promo house-promo--${target}`} aria-label={eyebrow} data-nosnippet>
      <a
        className="house-promo__link"
        href={href}
        target="_blank"
        rel="sponsored noopener"
        onClick={() => track("house_promo_click", { promo_target: target, promo_placement: placement })}
      >
        <img className="house-promo__logo" src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} />
        <span className="house-promo__eyebrow">{eyebrow}</span>
        <p className="house-promo__title">{title}</p>
        <p className="house-promo__body">{body}</p>
        <span className="house-promo__cta">{cta}<ArrowUpRight size={18} aria-hidden="true" /></span>
      </a>
    </aside>
  );
}

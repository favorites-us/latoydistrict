import type { Locale } from "./i18n";

export type PromoPlacement = "home" | "store" | "guide" | "index" | "street";

export function housePromo(locale: Locale, placement: PromoPlacement) {
  const target = locale === "es" ? "veoprecios" : "pennyplum";
  const url = new URL(`https://${target}.com/`);
  const params = new URLSearchParams();
  if (locale === "es") params.set("lang", "es");
  params.set("utm_source", "toydistrictlosangeles");
  params.set("utm_medium", "referral");
  params.set("utm_campaign", "toydistrict_crosspromo");
  params.set("utm_content", placement);
  url.search = params.toString();

  return {
    target,
    href: url.toString(),
    ...(locale === "es" ? {
      logo: { src: "/promo/veoprecios.svg", width: Math.round(10813 / 1487 * 22), height: 22, alt: "VeoPrecios" },
      eyebrow: "Patrocinado",
      title: "Ofertas semanales de supermercados latinos",
      body: "Folletos semanales para comparar precios en Las Vegas, Houston, Chicago, el sur de Florida y más.",
      cta: "Ver ofertas",
    } : {
      logo: { src: "/promo/pennyplum.svg", width: Math.round(159 / 30 * 28), height: 28, alt: "Pennyplum" },
      eyebrow: "Sponsored",
      title: "This week’s Asian market deals in LA",
      body: "Weekly flyers from 99 Ranch, H Mart, Little Tokyo Marketplace and more, in one search.",
      cta: "See this week’s deals",
    }),
  };
}

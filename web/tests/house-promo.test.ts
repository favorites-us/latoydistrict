import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { housePromo, type PromoPlacement } from "../lib/house-promo";

const placements: PromoPlacement[] = ["home", "store", "guide", "index", "street"];

for (const locale of ["en", "es"] as const) {
  for (const placement of placements) {
    test(`${locale} ${placement} promo has the exact destination and ordered tracking parameters`, () => {
      const promo = housePromo(locale, placement);
      const target = locale === "es" ? "veoprecios" : "pennyplum";
      assert.equal(promo.target, target);
      assert.equal(promo.href, `https://${target}.com/?${locale === "es" ? "lang=es&" : ""}utm_source=toydistrictlosangeles&utm_medium=referral&utm_campaign=toydistrict_crosspromo&utm_content=${placement}`);
      const params = new URL(promo.href).searchParams;
      assert.deepEqual([...params].filter(([key]) => key.startsWith("utm_")), [
        ["utm_source", "toydistrictlosangeles"],
        ["utm_medium", "referral"],
        ["utm_campaign", "toydistrict_crosspromo"],
        ["utm_content", placement],
      ]);
    });
  }
}

test("English promo uses the approved copy and proportional Pennyplum logo", () => {
  const { eyebrow, title, body, cta, logo } = housePromo("en", "home");
  assert.deepEqual({ eyebrow, title, body, cta }, {
    eyebrow: "Sponsored",
    title: "This week’s Asian market deals in LA",
    body: "Weekly flyers from 99 Ranch, H Mart, Little Tokyo Marketplace and more, in one search.",
    cta: "See this week’s deals",
  });
  assert.deepEqual(logo, { src: "/promo/pennyplum.svg", width: 148, height: 28, alt: "Pennyplum" });
});

test("Spanish promo uses the approved copy and rounded VeoPrecios logo size", () => {
  const { eyebrow, title, body, cta, logo } = housePromo("es", "home");
  assert.deepEqual({ eyebrow, title, body, cta }, {
    eyebrow: "Patrocinado",
    title: "Ofertas semanales de supermercados latinos",
    body: "Folletos semanales para comparar precios en Las Vegas, Houston, Chicago, el sur de Florida y más.",
    cta: "Ver ofertas",
  });
  assert.deepEqual(logo, { src: "/promo/veoprecios.svg", width: 160, height: 22, alt: "VeoPrecios" });
});

for (const [page, placement] of [
  ["HomePage", "home"], ["StorePage", "store"], ["GuidePage", "guide"],
  ["BusinessIndexPage", "index"], ["StreetPage", "street"],
]) {
  test(`${page} imports and renders exactly one ${placement} promo`, () => {
    const source = readFileSync(new URL(`../components/pages/${page}.tsx`, import.meta.url), "utf8");
    assert.equal((source.match(/import HousePromo from ["']@\/components\/HousePromo["']/g) ?? []).length, 1);
    assert.equal((source.match(/<HousePromo\b/g) ?? []).length, 1);
    assert.ok(source.includes(`<HousePromo locale={locale} placement="${placement}" />`));
  });
}

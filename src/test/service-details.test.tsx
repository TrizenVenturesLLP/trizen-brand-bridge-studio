import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ServiceHeroVisual, OverviewVisual } from "@/components/service-visuals";
import { serviceDetails } from "@/data/service-details";
import { catalog } from "@/data/services";

describe("service detail catalog", () => {
  it("gives each service its own photo, hero, overview and offer descriptions", () => {
    const photos = serviceDetails.map((s) => readFileSync("public" + s.photo, "base64"));
    const drawings = serviceDetails.map((s) =>
      renderToStaticMarkup(<ServiceHeroVisual service={s} />),
    );
    const previews = serviceDetails.map((s) =>
      renderToStaticMarkup(<OverviewVisual service={s} />),
    );
    expect(new Set(previews).size).toBe(catalog.length);
    for (const html of [...previews, ...drawings]) {
      expect(html).toContain("data-visual=");
      expect(html).toMatch(/data-visual="[^"]+"><(?:div|img)/);
      for (const [, src] of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
        expect(readFileSync("public" + src).length).toBeGreaterThan(0);
      }
    }
    const copy = serviceDetails.flatMap((s) => s.offers.map((o) => o.copy));
    expect(new Set(photos).size).toBe(catalog.length);
    expect(new Set(drawings).size).toBe(catalog.length);
    expect(new Set(copy).size).toBe(copy.length);
  });
  it.each(serviceDetails)(
    "preserves the $slug offerings and links to three other services",
    (s) => {
      expect(s.offers.map((o) => o.title)).toEqual(s.details);
      expect(s.name).toContain(s.highlight);
      expect(s.steps).toHaveLength(5);
      expect(new Set(s.related).size).toBe(3);
      for (const slug of s.related) {
        expect(slug).not.toBe(s.slug);
        expect(catalog.some((item) => item.slug === slug)).toBe(true);
      }
    },
  );
});

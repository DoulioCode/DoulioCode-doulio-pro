import { describe, expect, it } from "vitest";
import {
  APP_STORE_URL,
  GOOGLE_PLAY_URL,
  NAV_LINKS,
  becomeADoulaUrl,
  doulaCareStoreUrl,
  doulaTrainingContactUrl,
} from "./site";

describe("aspiring doula links", () => {
  it("send Become a Doula to doulio.org with where it was clicked", () => {
    expect(becomeADoulaUrl("hero")).toBe(
      "https://www.doulio.org/becomeadoula?source=pro-hero"
    );
  });

  it("preselect 'Becoming a certified doula' on the doulio.org contact form", () => {
    expect(doulaTrainingContactUrl("become-a-doula")).toBe(
      "https://www.doulio.org/contact?interest=certification&source=pro-become-a-doula"
    );
  });
});

describe("the Platform menu", () => {
  it("lists the three apps by name", () => {
    const platform = NAV_LINKS.find((link) => link.label === "Platform");
    expect(platform?.children?.map((child) => child.label)).toEqual([
      "Doulio OS",
      "Doulio: Doula Care",
      "Doulio Pro",
    ]);
  });
});

describe("the family app link", () => {
  it("opens Google Play on Android", () => {
    expect(doulaCareStoreUrl("Mozilla/5.0 (Linux; Android 16; Pixel 10) Chrome/140 Mobile")).toBe(
      GOOGLE_PLAY_URL
    );
  });

  it("opens the App Store on iPhones, computers and unknown devices", () => {
    expect(doulaCareStoreUrl("Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X)")).toBe(
      APP_STORE_URL
    );
    expect(doulaCareStoreUrl("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)")).toBe(APP_STORE_URL);
    expect(doulaCareStoreUrl(null)).toBe(APP_STORE_URL);
  });
});

import { describe, expect, it } from "vitest";

import {
  CLINIC_SOCIAL_LINKS,
  FACEBOOK_LINK,
  INSTAGRAM_LINK,
} from "@/lib/clinic-data";

describe("Redes sociales de la clínica", () => {
  it("enlaza el Instagram oficial facilitado por la clínica", () => {
    expect(INSTAGRAM_LINK.url).toBe("https://www.instagram.com/clinicaveterinariaelgatonegro/");
    expect(INSTAGRAM_LINK.handle).toBe("@clinicaveterinariaelgatonegro");
  });

  it("enlaza el Facebook oficial facilitado por la clínica", () => {
    expect(FACEBOOK_LINK.url).toBe(
      "https://www.facebook.com/profile.php?id=100088354922699",
    );
  });

  it("publica ambos perfiles sin repetir ninguno", () => {
    const urls = CLINIC_SOCIAL_LINKS.map((link) => link.url);
    expect(urls).toHaveLength(2);
    expect(new Set(urls).size).toBe(2);
    expect(CLINIC_SOCIAL_LINKS.map((link) => link.network).sort()).toEqual([
      "facebook",
      "instagram",
    ]);
  });
});

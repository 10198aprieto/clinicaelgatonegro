import { describe, expect, it } from "vitest";
import { CLINIC_INFO } from "@/lib/clinic-data";

describe("Teléfonos de la clínica y urgencias", () => {
  it("usa el teléfono fijo 983 64 01 07 para citas y contacto general", () => {
    expect(CLINIC_INFO.phoneDisplay).toBe("983 64 01 07");
    expect(CLINIC_INFO.phoneHref).toBe("tel:+34983640107");
  });

  it("reserva el móvil 611 50 05 23 exclusivamente para urgencias", () => {
    expect(CLINIC_INFO.urgencyPhoneDisplay).toBe("611 50 05 23");
    expect(CLINIC_INFO.urgencyPhoneHref).toBe("tel:+34611500523");
  });

  it("enlaza el WhatsApp de urgencias al mensaje oficial configurado", () => {
    expect(CLINIC_INFO.urgencyWhatsappHref).toBe(
      "https://api.whatsapp.com/send/?phone=34611500523&text=Hola,+contacto+con+vosotros+a+trav%C3%A9s+de+la+web+de+Cl%C3%ADnica+Veterinaria+El+Gato+Negro+por+una+urgencia+veterinaria.%0A%0AMi+mascota+necesita+atenci%C3%B3n.+%C2%BFPodr%C3%ADais+indicarme+c%C3%B3mo+proceder?%0A%0AMuchas+gracias.",
    );
  });
});
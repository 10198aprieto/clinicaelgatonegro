import { describe, expect, it } from "vitest";
import { validateAppointmentRequest } from "@/lib/appointment-validation";

function futureDateString(daysAhead = 3): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split("T")[0] ?? "2026-12-20";
}

describe("validateAppointmentRequest", () => {
  it("accepts a complete valid appointment request", () => {
    const res = validateAppointmentRequest({
      ownerName: "Laura Martín",
      phone: "611 500 523",
      email: "laura@ejemplo.es",
      petName: "Nube",
      species: "gato",
      reason: "Revisión general anual",
      preferredDate: futureDateString(),
      preferredTime: "Tarde (16:30 - 20:30)",
    });
    expect(res.success).toBe(true);
  });

  it("rejects past dates and invalid phone/email", () => {
    const res = validateAppointmentRequest({
      ownerName: "A",
      phone: "123",
      email: "correo-invalido",
      petName: "",
      species: "perro",
      reason: "Hola",
      preferredDate: "2020-01-01",
      preferredTime: "",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      expect(res.errors.ownerName).toBeDefined();
      expect(res.errors.phone).toBeDefined();
      expect(res.errors.email).toBeDefined();
      expect(res.errors.petName).toBeDefined();
      expect(res.errors.reason).toBeDefined();
      expect(res.errors.preferredDate).toBeDefined();
      expect(res.errors.preferredTime).toBeDefined();
    }
  });
});
import { z } from "zod";

export const PET_SPECIES = ["perro", "gato", "otro"] as const;
export type PetSpecies = (typeof PET_SPECIES)[number];

export const appointmentRequestSchema = z.object({
  ownerName: z.string().trim().min(2, "Indica tu nombre completo."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{9,18}$/, "Introduce un teléfono válido (al menos 9 dígitos)."),
  email: z.string().trim().email("Introduce un correo electrónico válido."),
  petName: z.string().trim().min(1, "Indica el nombre de tu mascota."),
  species: z.enum(PET_SPECIES, { message: "Selecciona la especie." }),
  reason: z.string().trim().min(5, "Cuéntanos brevemente el motivo de la consulta."),
  preferredDate: z
    .string()
    .trim()
    .min(1, "Selecciona una fecha preferida.")
    .refine((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${value}T00:00:00`);
      return !Number.isNaN(chosen.getTime()) && chosen >= today;
    }, "La fecha preferida no puede ser anterior a hoy."),
  preferredTime: z.string().trim().min(1, "Indica una franja horaria preferida."),
});

export type AppointmentRequestValues = z.infer<typeof appointmentRequestSchema>;

export type AppointmentFieldErrors = Partial<Record<keyof AppointmentRequestValues, string>>;

export function validateAppointmentRequest(
  input: AppointmentRequestValues,
): { success: true; data: AppointmentRequestValues } | { success: false; errors: AppointmentFieldErrors } {
  const result = appointmentRequestSchema.safeParse(input);
  if (result.success) {
    return { success: true, data: result.data };
  }
  const errors: AppointmentFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof AppointmentRequestValues | undefined;
    if (key && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return { success: false, errors };
}
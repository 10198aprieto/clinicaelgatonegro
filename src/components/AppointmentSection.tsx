import { useEffect, useState } from "react";
import { CalendarCheck, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Textarea } from "@/components/ui/textarea";
import {
  validateAppointmentRequest,
  type AppointmentFieldErrors,
  type AppointmentRequestValues,
} from "@/lib/appointment-validation";
import { CLINIC_INFO } from "@/lib/clinic-data";

interface AppointmentSectionProps {
  preselectedService: string | null;
  phoneDisplay: string;
}

const INITIAL_FORM: AppointmentRequestValues = {
  ownerName: "",
  phone: "",
  email: "",
  petName: "",
  species: "perro",
  reason: "",
  preferredDate: "",
  preferredTime: "Mañana (10:30 - 14:00)",
};

export function AppointmentSection({ preselectedService, phoneDisplay }: AppointmentSectionProps) {
  const [values, setValues] = useState<AppointmentRequestValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<AppointmentFieldErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<AppointmentRequestValues | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({
        ...prev,
        reason: `Solicitud de información o cita para: ${preselectedService}`,
      }));
      setSubmittedRequest(null);
    }
  }, [preselectedService]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validation = validateAppointmentRequest(values);
    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedRequest(validation.data);
  }

  const minDate = new Date().toISOString().split("T")[0];

  return (
    <section id="cita" className="bg-background py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <ScrollReveal direction="left" className="lg:col-span-5">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Solicita tu cita veterinaria
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Indícanos los datos de tu mascota y tu disponibilidad preferida. Este formulario envía
            una <strong>solicitud de cita</strong>: el equipo de la clínica se pondrá en contacto
            contigo para confirmar fecha y hora definitivas.
          </p>

          <div className="mt-7 space-y-3 rounded-2xl border border-border bg-sage-soft/75 p-6">
            <p className="font-display text-sm font-semibold text-foreground">
              ¿Prefieres hablar directamente con la clínica?
            </p>
            <p className="text-sm text-muted-foreground">
              Puedes llamarnos o escribirnos para consultar disponibilidad inmediata.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Button asChild size="sm">
                <a href={CLINIC_INFO.phoneHref}>
                  <Phone className="h-4 w-4" />
                  <span>Llamar 983 64 01 07</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={CLINIC_INFO.whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          delay={90}
          className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:col-span-7"
        >
          {submittedRequest ? (
            <div className="space-y-4 py-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground">
                Solicitud de cita preparada
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Gracias, <strong className="text-foreground">{submittedRequest.ownerName}</strong>.
                Hemos registrado los datos de tu solicitud para{" "}
                <strong className="text-foreground">{submittedRequest.petName}</strong> (
                {submittedRequest.species}) con preferencia el{" "}
                <strong className="text-foreground">{submittedRequest.preferredDate}</strong> (
                {submittedRequest.preferredTime}).
              </p>
              <p className="rounded-xl border border-border bg-cream p-3.5 text-xs leading-relaxed text-foreground">
                <strong>Importante:</strong> esta solicitud no reserva automáticamente una hora. La
                cita quedará confirmada únicamente cuando la clínica contacte contigo o al llamar al{" "}
                {phoneDisplay}.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setValues(INITIAL_FORM);
                  setSubmittedRequest(null);
                }}
              >
                Enviar otra solicitud
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ownerName">Nombre del propietario *</Label>
                <Input
                  id="ownerName"
                  value={values.ownerName}
                  onChange={(e) => setValues((v) => ({ ...v, ownerName: e.target.value }))}
                  placeholder="Tu nombre y apellidos"
                />
                {errors.ownerName && <p className="text-xs text-destructive">{errors.ownerName}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                  placeholder="Ej. 611 500 523"
                />
                {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Correo electrónico *</Label>
                <Input
                  id="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                  placeholder="tu@correo.es"
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="petName">Nombre de la mascota *</Label>
                <Input
                  id="petName"
                  value={values.petName}
                  onChange={(e) => setValues((v) => ({ ...v, petName: e.target.value }))}
                  placeholder="Ej. Luna"
                />
                {errors.petName && <p className="text-xs text-destructive">{errors.petName}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="species">Especie *</Label>
                <select
                  id="species"
                  value={values.species}
                  onChange={(e) =>
                    setValues((v) => ({
                      ...v,
                      species: e.target.value as AppointmentRequestValues["species"],
                    }))
                  }
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="perro">Perro</option>
                  <option value="gato">Gato</option>
                  <option value="otro">Otro</option>
                </select>
                {errors.species && <p className="text-xs text-destructive">{errors.species}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="preferredDate">Fecha preferida *</Label>
                <Input
                  id="preferredDate"
                  type="date"
                  min={minDate}
                  value={values.preferredDate}
                  onChange={(e) => setValues((v) => ({ ...v, preferredDate: e.target.value }))}
                />
                {errors.preferredDate && (
                  <p className="text-xs text-destructive">{errors.preferredDate}</p>
                )}
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="preferredTime">Franja horaria preferida *</Label>
                <select
                  id="preferredTime"
                  value={values.preferredTime}
                  onChange={(e) => setValues((v) => ({ ...v, preferredTime: e.target.value }))}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="Mañana (10:30 - 14:00)">Mañana</option>
                  <option value="Mediodía (12:00 - 14:00)">Mediodía</option>
                  <option value="Tarde (16:30 - 20:30)">Tarde</option>
                </select>
                {errors.preferredTime && (
                  <p className="text-xs text-destructive">{errors.preferredTime}</p>
                )}
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="reason">Motivo de la consulta *</Label>
                <Textarea
                  id="reason"
                  rows={3}
                  value={values.reason}
                  onChange={(e) => setValues((v) => ({ ...v, reason: e.target.value }))}
                  placeholder="Revisión general, vacunación, peluquería, síntomas..."
                />
                {errors.reason && <p className="text-xs text-destructive">{errors.reason}</p>}
              </div>

              <div className="sm:col-span-2">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Enviar solicitud de cita
                </Button>
                <p className="mt-2.5 text-center text-xs text-muted-foreground">
                  La hora definitiva quedará confirmada cuando la clínica responda a tu solicitud.
                </p>
              </div>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
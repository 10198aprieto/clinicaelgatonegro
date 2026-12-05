import { AlertTriangle, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SocialLinks } from "@/components/SocialLinks";
import { CLINIC_INFO } from "@/lib/clinic-data";
import type { GooglePlaceDetails } from "@/lib/google-places.functions";

interface UrgencyAndContactSectionProps {
  placeData: GooglePlaceDetails;
}

export function UrgencySection() {
  return (
    <section
      id="urgencias"
      aria-labelledby="urgencias-heading"
      className="bg-forest py-8 text-forest-foreground sm:py-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="pulse-soft mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-foreground/15">
            <AlertTriangle className="h-6 w-6 text-cream" />
          </div>
          <div className="max-w-2xl">
            <h2 id="urgencias-heading" className="font-display text-xl font-bold sm:text-2xl">
              Atención de urgencias veterinarias
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-forest-foreground/90">
              {CLINIC_INFO.urgencyNote}
            </p>
            <p className="mt-1 text-xs text-forest-foreground/75">
              Horario y condiciones del servicio de urgencias sujetos a confirmación directa con la
              clínica.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Button
            asChild
            variant="hero"
            size="lg"
            className="transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <a href={CLINIC_INFO.urgencyPhoneHref}>
              <Phone className="h-4 w-4" />
              <span>Consultar urgencia: {CLINIC_INFO.urgencyPhoneDisplay}</span>
            </a>
          </Button>
          <Button
            asChild
            variant="heroOutline"
            size="lg"
            className="transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <a
              href={CLINIC_INFO.urgencyWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function UrgencyAndContactSection({ placeData }: UrgencyAndContactSectionProps) {
  const phoneDisplay = placeData.nationalPhoneNumber ?? CLINIC_INFO.phoneDisplay;
  const phoneClean = phoneDisplay.replace(/\s+/g, "");
  const phoneHref = phoneClean.startsWith("+") ? `tel:${phoneClean}` : `tel:+34${phoneClean}`;
  const hours = placeData.weekdayDescriptions;

  return (
    <section id="contacto" className="bg-sage-soft/65 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Contacto y ubicación
            </h2>
            <p className="mt-2.5 text-base text-muted-foreground">
              Encuéntranos fácilmente en Arroyo de la Encomienda, Valladolid.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <ScrollReveal
              direction="left"
              className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-5"
            >
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-foreground">Dirección</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Calle Hernando de Soto, 13, 47195 Arroyo de la Encomienda, Valladolid, España</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-foreground">Teléfono</h3>
                  <a
                    href={phoneHref}
                    className="mt-1 inline-block text-sm font-medium text-primary hover:underline"
                  >
                    {phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    Correo electrónico
                  </h3>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="mt-1 inline-block text-sm text-foreground hover:text-primary hover:underline"
                  >
                    {CLINIC_INFO.email}
                  </a>
                  <p className="text-xs text-muted-foreground">{CLINIC_INFO.emailEditableNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    Horario de apertura
                  </h3>
                  {hours.length > 0 ? (
                    <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground">
                      {hours.map((line) => (
                        <li key={line} className="capitalize">
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-sm text-muted-foreground">
                      [Horario editable — confirmar horario vigente o revisar en Google Maps]
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button asChild size="sm">
                  <a href={phoneHref}>
                    <Phone className="h-4 w-4" />
                    Llamar ahora
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <a
                    href={CLINIC_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Navigation className="h-4 w-4" />
                    Cómo llegar
                  </a>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                <span className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Síguenos
                </span>
                <SocialLinks variant="card" />
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={100}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs lg:col-span-7"
            >
              <iframe
                title="Ubicación de Clínica Veterinaria El Gato Negro en Google Maps"
                src={CLINIC_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full border-0 lg:h-full lg:min-h-[430px]"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>
  );
}
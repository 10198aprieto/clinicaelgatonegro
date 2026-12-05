import {
  Activity,
  ArrowRight,
  HeartPulse,
  Microscope,
  Scan,
  Scissors,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CLINIC_SERVICES, type ClinicServiceItem } from "@/lib/clinic-data";

const SERVICE_ICONS: Record<ClinicServiceItem["iconName"], typeof Stethoscope> = {
  stethoscope: Stethoscope,
  "scissors-medical": Scissors,
  "heart-pulse": HeartPulse,
  microscope: Microscope,
  scan: Scan,
  activity: Activity,
  sparkles: Sparkles,
};

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="servicios" className="bg-sage-soft/75 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Servicios veterinarios
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Atención integral para el cuidado de perros y gatos en Arroyo de la Encomienda. Consulta
            disponibilidad o solicita cita para el servicio que necesites.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CLINIC_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <ScrollReveal key={service.id} delay={(idx % 3) * 80}>
                <article className="card-interactive group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 hover:border-primary/40">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => onSelectService(service.title)}
                      className="w-full justify-between"
                    >
                      Solicitar información o cita
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { ArrowRight, Calendar, HeartHandshake, PawPrint, ShieldCheck, Stethoscope } from "lucide-react";
import heroVetImg from "@/assets/hero-veterinario.jpg";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CLINIC_ADVANTAGES } from "@/lib/clinic-data";

const ADVANTAGE_ICONS = [HeartHandshake, Stethoscope, ShieldCheck] as const;

export function HeroSection() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="relative min-h-[540px] w-full sm:min-h-[600px] lg:min-h-[640px]">
        <img
          src={heroVetImg}
          alt="Veterinaria atendiendo con cariño a un gato negro y un perro en Clínica Veterinaria El Gato Negro"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" />

        <div className="relative mx-auto flex min-h-[540px] max-w-6xl items-center px-4 py-16 sm:min-h-[600px] sm:px-6 lg:min-h-[640px]">
          <div className="section-reveal max-w-2xl text-forest-foreground">
            <p className="inline-flex items-center gap-2 rounded-full bg-forest-foreground/15 px-3.5 py-1 text-xs font-medium tracking-wide text-forest-foreground backdrop-blur-xs">
              <PawPrint className="h-3.5 w-3.5" />
              Arroyo de la Encomienda · Valladolid
            </p>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Cuidamos de quienes más quieres
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-forest-foreground/90 sm:text-lg">
              Tu clínica veterinaria de confianza en Arroyo de la Encomienda. Cercanía, criterio
              clínico y un entorno pensado para el bienestar de perros y gatos.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                variant="hero"
                size="lg"
                className="transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <a href="#cita">
                  <Calendar className="h-4 w-4" />
                  Pedir cita
                </a>
              </Button>
              <Button
                asChild
                variant="heroOutline"
                size="lg"
                className="group transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <a href="#servicios">
                  Conoce nuestros servicios
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-cream">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          {CLINIC_ADVANTAGES.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[idx] ?? PawPrint;
            return (
              <ScrollReveal key={item.title} delay={idx * 90}>
                <div className="group flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-semibold text-foreground">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { Cat, Heart, PawPrint, UserRound } from "lucide-react";
import fachadaAsset from "@/assets/fachada-clinica.png.asset.json";
import consultaFelinaImg from "@/assets/consulta-felina.jpg";
import cuidadosPerroImg from "@/assets/cuidados-perro.jpg";
import { ScrollReveal } from "@/components/ScrollReveal";
import { EDITABLE_TEAM_SLOTS } from "@/lib/clinic-data";

export function AboutSection() {
  return (
    <section id="nosotros" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <ScrollReveal direction="left" className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Una clínica cercana comprometida con el bienestar animal
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              En <strong className="font-medium text-foreground">Clínica Veterinaria El Gato Negro</strong>{" "}
              entendemos que cada perro y cada gato forma parte de tu familia. Trabajamos con rigor
              veterinario, escucha activa y un trato pausado para que cada visita resulte lo más
              tranquila posible.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Nuestras instalaciones en Arroyo de la Encomienda están diseñadas para favorecer un
              ambiente sereno, acompañar cada etapa vital de tu mascota y resolver tus dudas con
              claridad y honestidad.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="card-interactive rounded-xl border border-border bg-sage-soft/70 p-4">
                <div className="flex items-center gap-2 text-primary">
                  <Cat className="h-5 w-5" />
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    Entorno respetuoso
                  </h3>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Manejo amable adaptado tanto a gatos como a perros para reducir el estrés en
                  consulta.
                </p>
              </div>
              <div className="card-interactive rounded-xl border border-border bg-cream/80 p-4">
                <div className="flex items-center gap-2 text-primary">
                  <Heart className="h-5 w-5" />
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    Compromiso continuo
                  </h3>
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Prevención, diagnóstico y seguimiento transparente contigo en cada decisión.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <figure className="group overflow-hidden rounded-2xl border border-border bg-card shadow-xs sm:col-span-2">
              <div className="overflow-hidden">
                <img
                  src={fachadaAsset.url}
                  alt="Fachada real de Clínica Veterinaria El Gato Negro en Arroyo de la Encomienda"
                  className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-64"
                />
              </div>
              <figcaption className="px-4 py-2.5 text-xs text-muted-foreground">
                Fachada de Clínica Veterinaria El Gato Negro · C. de Hernando de Soto, 13
              </figcaption>
            </figure>
            <div className="group overflow-hidden rounded-2xl border border-border">
              <img
                src={consultaFelinaImg}
                alt="Atención veterinaria tranquila para gatos"
                className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="group overflow-hidden rounded-2xl border border-border">
              <img
                src={cuidadosPerroImg}
                alt="Revisión veterinaria cercana para perros"
                className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-16 border-t border-border pt-14">
          <ScrollReveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Nuestro equipo veterinario
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
                Espacio preparado para presentar a los veterinarios y auxiliares de la clínica. Los
                campos inferiores son provisionales y editables hasta confirmar los datos reales.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              <PawPrint className="h-3.5 w-3.5" />
              Contenido provisional editable
            </span>
          </ScrollReveal>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {EDITABLE_TEAM_SLOTS.map((slot, idx) => (
              <ScrollReveal key={slot.id} delay={idx * 90}>
                <article className="card-interactive h-full rounded-2xl border border-dashed border-primary/35 bg-card p-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <UserRound className="h-8 w-8" />
                  </div>
                <p className="mt-4 text-xs font-medium uppercase tracking-wide text-primary">
                  {slot.roleLabel}
                </p>
                <h4 className="mt-1 font-display text-lg font-semibold text-foreground">
                  {slot.namePlaceholder}
                </h4>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {slot.specialtyPlaceholder}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {slot.bioPlaceholder}
                </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
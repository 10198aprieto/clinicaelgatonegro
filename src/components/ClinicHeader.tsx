import { useEffect, useState } from "react";
import { Calendar, Menu, Phone, X } from "lucide-react";
import logoAsset from "@/assets/logo-gato-negro.png.asset.json";
import { Button } from "@/components/ui/button";
import { CLINIC_INFO } from "@/lib/clinic-data";
import { publicAssetUrl } from "@/lib/assets";

const NAV_ITEMS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

export function ClinicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:flex lg:justify-between">
        <a href="#inicio" className="group flex min-w-0 items-center gap-3">
          <img
            src={publicAssetUrl(logoAsset.url)}
            alt="Logotipo Clínica Veterinaria El Gato Negro"
            className="h-11 w-11 shrink-0 rounded-full bg-card object-contain ring-1 ring-border transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <div className="min-w-0">
            <span className="block truncate font-display text-sm font-semibold tracking-tight text-foreground sm:text-base">
              {CLINIC_INFO.name}
            </span>
            <span className="block truncate text-xs text-muted-foreground">
              Arroyo de la Encomienda · Valladolid
            </span>
          </div>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-animated text-sm font-medium text-foreground/85 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex"
          >
            <a href="#cita">
              <Calendar className="h-4 w-4" />
              Pedir cita
            </a>
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú de navegación"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <Button asChild className="w-full" onClick={() => setMobileOpen(false)}>
              <a href="#cita">
                <Calendar className="h-4 w-4" />
                Pedir cita
              </a>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <a href={CLINIC_INFO.phoneHref}>
                <Phone className="h-4 w-4" />
                Llamar: {CLINIC_INFO.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      )}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-primary transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}

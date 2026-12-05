import { useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import logoAsset from "@/assets/logo-gato-negro.png.asset.json";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CLINIC_INFO,
  INSTAGRAM_LINK,
  LEGAL_TEXTS,
  type LegalDocKey,
} from "@/lib/clinic-data";

interface ClinicFooterProps {
  address: string;
  phoneDisplay: string;
}

export function ClinicFooter({ address, phoneDisplay }: ClinicFooterProps) {
  const [activeLegal, setActiveLegal] = useState<LegalDocKey | null>(null);
  const currentDoc = activeLegal ? LEGAL_TEXTS[activeLegal] : null;

  return (
    <footer className="border-t border-border bg-forest text-forest-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logoAsset.url}
              alt="Logotipo Clínica Veterinaria El Gato Negro"
              className="h-12 w-12 rounded-full bg-cream object-contain p-0.5"
            />
            <div>
              <p className="font-display text-base font-semibold">{CLINIC_INFO.name}</p>
              <p className="text-xs text-forest-foreground/75">{CLINIC_INFO.locality}</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-forest-foreground/85">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href={CLINIC_INFO.phoneHref} className="hover:underline">
                {phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-forest-foreground/80">
            Secciones
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-forest-foreground/85">
            <li>
              <a href="#inicio" className="hover:text-cream hover:underline">
                Inicio
              </a>
            </li>
            <li>
              <a href="#nosotros" className="hover:text-cream hover:underline">
                Nosotros
              </a>
            </li>
            <li>
              <a href="#servicios" className="hover:text-cream hover:underline">
                Servicios
              </a>
            </li>
            <li>
              <a href="#resenas" className="hover:text-cream hover:underline">
                Reseñas de Google
              </a>
            </li>
            <li>
              <a href="#consejos" className="hover:text-cream hover:underline">
                Consejos veterinarios
              </a>
            </li>
            <li>
              <a href="#cita" className="hover:text-cream hover:underline">
                Pedir cita
              </a>
            </li>
            <li>
              <a href="#contacto" className="hover:text-cream hover:underline">
                Contacto
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-forest-foreground/80">
            Información legal
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-forest-foreground/85">
            <li>
              <button
                type="button"
                onClick={() => setActiveLegal("privacidad")}
                className="cursor-pointer hover:text-cream hover:underline"
              >
                Política de privacidad
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActiveLegal("cookies")}
                className="cursor-pointer hover:text-cream hover:underline"
              >
                Política de cookies
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setActiveLegal("aviso")}
                className="cursor-pointer hover:text-cream hover:underline"
              >
                Aviso legal
              </button>
            </li>
          </ul>
          <h3 className="mt-6 font-display text-sm font-semibold uppercase tracking-wider text-forest-foreground/80">
            Síguenos
          </h3>
          <div className="mt-3 flex items-center gap-3">
            <SocialLinks variant="footer" />
            <a
              href={INSTAGRAM_LINK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-forest-foreground/70 transition-colors hover:text-cream hover:underline"
            >
              {INSTAGRAM_LINK.handle}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-forest-foreground/15 px-4 py-5 text-center text-xs text-forest-foreground/70">
        © {new Date().getFullYear()} {CLINIC_INFO.name} · Arroyo de la Encomienda, Valladolid.
      </div>

      <Dialog open={currentDoc !== null} onOpenChange={(open) => !open && setActiveLegal(null)}>
        <DialogContent className="max-w-lg">
          {currentDoc && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-xl">{currentDoc.title}</DialogTitle>
              </DialogHeader>
              <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                {currentDoc.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </footer>
  );
}
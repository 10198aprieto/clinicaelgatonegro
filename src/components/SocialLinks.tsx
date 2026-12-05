import { Facebook, Instagram } from "lucide-react";
import {
  CLINIC_INFO,
  CLINIC_SOCIAL_LINKS,
  type ClinicSocialLink,
} from "@/lib/clinic-data";

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
} as const;

interface SocialLinksProps {
  variant?: "footer" | "card";
  className?: string;
}

export function SocialLinks({ variant = "card", className = "" }: SocialLinksProps) {
  const isFooter = variant === "footer";

  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {CLINIC_SOCIAL_LINKS.map((social: ClinicSocialLink) => {
        const Icon = SOCIAL_ICONS[social.network];
        return (
          <li key={social.network}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.name} de ${CLINIC_INFO.name}: ${social.handle}`}
              title={`${social.name} · ${social.handle}`}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 ${
                isFooter
                  ? "border-forest-foreground/25 text-forest-foreground/85 hover:border-accent hover:text-cream"
                  : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              <Icon className="h-4 w-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

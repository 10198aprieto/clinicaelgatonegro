export interface ClinicServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "stethoscope"
    | "scissors-medical"
    | "heart-pulse"
    | "microscope"
    | "scan"
    | "activity"
    | "sparkles";
}

export interface TeamMemberSlot {
  id: string;
  roleLabel: string;
  namePlaceholder: string;
  specialtyPlaceholder: string;
  bioPlaceholder: string;
}

export interface ClinicSocialLink {
  network: "instagram" | "facebook";
  name: string;
  handle: string;
  url: string;
}

export const INSTAGRAM_LINK: ClinicSocialLink = {
  network: "instagram",
  name: "Instagram",
  handle: "@clinicaveterinariaelgatonegro",
  url: "https://www.instagram.com/clinicaveterinariaelgatonegro/",
};

export const FACEBOOK_LINK: ClinicSocialLink = {
  network: "facebook",
  name: "Facebook",
  handle: "Clínica Veterinaria El Gato Negro",
  url: "https://www.facebook.com/profile.php?id=100088354922699",
};

export const CLINIC_SOCIAL_LINKS: readonly ClinicSocialLink[] = [INSTAGRAM_LINK, FACEBOOK_LINK];

export const CLINIC_INFO = {
  name: "Clínica Veterinaria El Gato Negro",
  shortName: "El Gato Negro",
  locality: "Arroyo de la Encomienda, Valladolid",
  placeId: "ChIJ4ZzS2LZtRw0RdaYBRE6BbQ0",
  // Datos confirmados en la fachada y ficha pública de la clínica
  address: "C. de Hernando de Soto, 13, 47195 Arroyo de la Encomienda, Valladolid",
  phoneDisplay: "611 500 523",
  phoneHref: "tel:+34611500523",
  whatsappHref: "https://wa.me/34611500523",
  // Perfiles oficiales facilitados por la clínica
  socialLinks: CLINIC_SOCIAL_LINKS,
  // Campos editables pendientes de confirmación final por la clínica
  email: "hola@cvelgatonegro.com",
  emailEditableNote: "Correo editable — confirmar dirección oficial de recepción",
  urgencyNote:
    "Antes de desplazarte por una urgencia, llama a la clínica para confirmar disponibilidad y condiciones del servicio.",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Cl%C3%ADnica+Veterinaria+El+Gato+Negro,+C.+de+Hernando+de+Soto,+13,+47195+Arroyo+de+la+Encomienda,+Valladolid&destination_place_id=ChIJ4ZzS2LZtRw0RdaYBRE6BbQ0",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Cl%C3%ADnica+Veterinaria+El+Gato+Negro,+C.+de+Hernando+de+Soto,+13,+47195+Arroyo+de+la+Encomienda,+Valladolid&t=&z=16&ie=UTF8&iwloc=&output=embed",
} as const;

export const CLINIC_ADVANTAGES = [
  {
    title: "Atención cercana",
    description: "Trato amable y tranquilo para que tú y tu mascota os sintáis acompañados en cada visita.",
  },
  {
    title: "Profesionales cualificados",
    description: "Equipo veterinario dedicado al diagnóstico riguroso y al cuidado responsable.",
  },
  {
    title: "Cuidado personalizado",
    description: "Seguimiento adaptado a la edad, especie y necesidades concretas de cada animal.",
  },
] as const;

export const CLINIC_SERVICES: ClinicServiceItem[] = [
  {
    id: "medicina-general",
    title: "Medicina general",
    description:
      "Consultas veterinarias, revisiones periódicas y seguimiento preventivo para perros y gatos.",
    iconName: "stethoscope",
  },
  {
    id: "cirugia",
    title: "Cirugía",
    description:
      "Intervenciones quirúrgicas veterinarias con valoración previa y acompañamiento postoperatorio.",
    iconName: "scissors-medical",
  },
  {
    id: "hospitalizacion",
    title: "Hospitalización",
    description:
      "Espacio adaptado para la observación, el descanso y la recuperación controlada de tu mascota.",
    iconName: "heart-pulse",
  },
  {
    id: "analisis-clinicos",
    title: "Análisis clínicos",
    description:
      "Pruebas de laboratorio veterinario para apoyar el diagnóstico y el control de salud.",
    iconName: "microscope",
  },
  {
    id: "radiologia",
    title: "Radiología",
    description:
      "Diagnóstico por imagen mediante radiografía para evaluar de forma precisa y rápida.",
    iconName: "scan",
  },
  {
    id: "ecografia",
    title: "Ecografía",
    description:
      "Exploración ecográfica no invasiva para el estudio detallado de tejidos y órganos.",
    iconName: "activity",
  },
  {
    id: "peluqueria",
    title: "Peluquería canina y felina",
    description:
      "Higiene y cuidado del manto adaptados a perros y gatos en un entorno tranquilo.",
    iconName: "sparkles",
  },
];

export const EDITABLE_TEAM_SLOTS: TeamMemberSlot[] = [
  {
    id: "vet-1",
    roleLabel: "Veterinario/a titular · Dato editable",
    namePlaceholder: "[Nombre y apellidos del/la veterinario/a]",
    specialtyPlaceholder: "[Especialidad o área principal · Editable]",
    bioPlaceholder:
      "Espacio reservado para añadir la fotografía real, titulación y presentación confirmada por la clínica.",
  },
  {
    id: "vet-2",
    roleLabel: "Veterinario/a · Dato editable",
    namePlaceholder: "[Nombre y apellidos del/la profesional]",
    specialtyPlaceholder: "[Área de atención clínica · Editable]",
    bioPlaceholder:
      "Sustituir este bloque provisional con la información y fotografía verificadas del equipo.",
  },
  {
    id: "aux-1",
    roleLabel: "Auxiliar técnico veterinario / Peluquería · Dato editable",
    namePlaceholder: "[Nombre y apellidos del/la auxiliar]",
    specialtyPlaceholder: "[Atención en clínica y cuidados · Editable]",
    bioPlaceholder:
      "Espacio preparado para presentar al personal auxiliar y de peluquería cuando la clínica confirme sus datos.",
  },
];

export type LegalDocKey = "privacidad" | "cookies" | "aviso";

export const LEGAL_TEXTS: Record<LegalDocKey, { title: string; paragraphs: string[] }> = {
  privacidad: {
    title: "Política de privacidad",
    paragraphs: [
      "Responsable del tratamiento: Clínica Veterinaria El Gato Negro (C. de Hernando de Soto, 13, 47195 Arroyo de la Encomienda, Valladolid). [Completar CIF/NIF y datos registrales definitivos antes de publicar].",
      "Finalidad: gestionar las solicitudes de cita y consultas enviadas a través del formulario de contacto. El envío del formulario no confirma automáticamente una cita hasta que la clínica contacte contigo.",
      "Derechos: puedes solicitar el acceso, rectificación, supresión u oposición al tratamiento de tus datos escribiendo a la dirección oficial de contacto de la clínica.",
    ],
  },
  cookies: {
    title: "Política de cookies",
    paragraphs: [
      "Este sitio web utiliza únicamente almacenamiento técnico necesario en tu navegador para recordar los artículos editados en el panel de consejos y ofrecer una correcta visualización del mapa interactivo de Google Maps.",
      "No se instalan cookies publicitarias ni de seguimiento sin tu consentimiento previo. [Actualizar esta política si en el futuro se añaden herramientas de analítica].",
    ],
  },
  aviso: {
    title: "Aviso legal",
    paragraphs: [
      "Titular: Clínica Veterinaria El Gato Negro · C. de Hernando de Soto, 13, 47195 Arroyo de la Encomienda, Valladolid · Teléfono: 611 500 523. [Añadir razón social y número de colegiado/registro sanitario definitivo].",
      "Los contenidos informativos de esta web tienen carácter orientativo y en ningún caso sustituyen la valoración presencial de un profesional veterinario.",
    ],
  },
};
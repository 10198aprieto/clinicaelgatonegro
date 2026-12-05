import consultaFelinaImg from "@/assets/consulta-felina.jpg";
import cuidadosPerroImg from "@/assets/cuidados-perro.jpg";
import heroVetImg from "@/assets/hero-veterinario.jpg";

export const ARTICLE_CATEGORIES = [
  "Salud de perros",
  "Salud de gatos",
  "Alimentación",
  "Prevención y vacunación",
  "Cuidados diarios",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export interface VetArticle {
  id: string;
  title: string;
  category: ArticleCategory;
  summary: string;
  content: string;
  imageKey: "gato" | "perro" | "clinica";
  status: "borrador-editable" | "publicado";
  updatedAt: string;
}

export const ARTICLE_IMAGE_MAP: Record<VetArticle["imageKey"], string> = {
  gato: consultaFelinaImg,
  perro: cuidadosPerroImg,
  clinica: heroVetImg,
};

const STORAGE_KEY = "el_gato_negro_articles_v1";

export const INITIAL_ARTICLES: VetArticle[] = [
  {
    id: "tpl-salud-gatos",
    title: "[Plantilla editable] Cómo preparar el transportín para reducir el estrés felino",
    category: "Salud de gatos",
    summary:
      "Espacio preparado para que el equipo veterinario publique pautas verificadas sobre visitas tranquilas con gatos.",
    content:
      "Contenido provisional pendiente de redacción y revisión por el equipo veterinario de Clínica Veterinaria El Gato Negro. Puedes editar o eliminar este borrador desde el botón «Gestionar artículos».",
    imageKey: "gato",
    status: "borrador-editable",
    updatedAt: "Plantilla editable",
  },
  {
    id: "tpl-salud-perros",
    title: "[Plantilla editable] Revisión periódica en perros: qué consultar en cada visita",
    category: "Salud de perros",
    summary:
      "Estructura lista para publicar recomendaciones reales de la clínica sobre revisiones generales en perros.",
    content:
      "Contenido provisional pendiente de validación veterinaria. Utiliza el panel «Gestionar artículos» para redactar el texto definitivo revisado por la clínica.",
    imageKey: "perro",
    status: "borrador-editable",
    updatedAt: "Plantilla editable",
  },
  {
    id: "tpl-prevencion",
    title: "[Plantilla editable] Calendario orientativo de prevención y vacunación",
    category: "Prevención y vacunación",
    summary:
      "Ficha editable para detallar las pautas de prevención y desparasitación recomendadas por el centro.",
    content:
      "Este artículo es una plantilla editable sin indicaciones médicas publicadas. Complétalo desde el gestor de artículos con las pautas oficiales de la clínica.",
    imageKey: "clinica",
    status: "borrador-editable",
    updatedAt: "Plantilla editable",
  },
  {
    id: "tpl-alimentacion",
    title: "[Plantilla editable] Claves sobre alimentación adaptada a cada etapa",
    category: "Alimentación",
    summary:
      "Espacio reservado para consejos de nutrición canina y felina aprobados por el equipo veterinario.",
    content:
      "Borrador editable listo para incorporar la guía de alimentación de la clínica sin atribuir consejos sin verificar.",
    imageKey: "gato",
    status: "borrador-editable",
    updatedAt: "Plantilla editable",
  },
  {
    id: "tpl-cuidados-diarios",
    title: "[Plantilla editable] Higiene del manto y cuidados diarios en casa",
    category: "Cuidados diarios",
    summary:
      "Artículo editable sobre cepillado, higiene y preparación para sesiones de peluquería canina y felina.",
    content:
      "Borrador editable listo para que la clínica añada sus recomendaciones reales de higiene y cuidados diarios.",
    imageKey: "perro",
    status: "borrador-editable",
    updatedAt: "Plantilla editable",
  },
];

export function loadStoredArticles(): VetArticle[] {
  if (typeof window === "undefined") return INITIAL_ARTICLES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return INITIAL_ARTICLES;
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return INITIAL_ARTICLES;
    return parsed as VetArticle[];
  } catch {
    return INITIAL_ARTICLES;
  }
}

export function saveStoredArticles(articles: VetArticle[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
}
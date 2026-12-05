import { useEffect, useState } from "react";
import { BookOpen, Pencil, Plus, Settings2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ARTICLE_CATEGORIES,
  ARTICLE_IMAGE_MAP,
  INITIAL_ARTICLES,
  loadStoredArticles,
  saveStoredArticles,
  type ArticleCategory,
  type VetArticle,
} from "@/lib/articles-store";

type FilterCategory = "Todas" | ArticleCategory;

interface ArticleFormState {
  id: string | null;
  title: string;
  category: ArticleCategory;
  summary: string;
  content: string;
  imageKey: VetArticle["imageKey"];
}

const EMPTY_FORM: ArticleFormState = {
  id: null,
  title: "",
  category: "Salud de perros",
  summary: "",
  content: "",
  imageKey: "clinica",
};

export function TipsSection() {
  const [articles, setArticles] = useState<VetArticle[]>(INITIAL_ARTICLES);
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("Todas");
  const [readingArticle, setReadingArticle] = useState<VetArticle | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [form, setForm] = useState<ArticleFormState>(EMPTY_FORM);

  useEffect(() => {
    setArticles(loadStoredArticles());
  }, []);

  const visibleArticles =
    selectedCategory === "Todas"
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  function handleSaveArticle(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.summary.trim() || !form.content.trim()) {
      toast.error("Completa título, resumen y contenido del artículo.");
      return;
    }

    const todayLabel = new Date().toLocaleDateString("es-ES");
    const nextList = form.id
      ? articles.map((item) =>
          item.id === form.id
            ? {
                ...item,
                title: form.title.trim(),
                category: form.category,
                summary: form.summary.trim(),
                content: form.content.trim(),
                imageKey: form.imageKey,
                status: "publicado" as const,
                updatedAt: todayLabel,
              }
            : item,
        )
      : [
          {
            id: `art-${Date.now()}`,
            title: form.title.trim(),
            category: form.category,
            summary: form.summary.trim(),
            content: form.content.trim(),
            imageKey: form.imageKey,
            status: "publicado" as const,
            updatedAt: todayLabel,
          },
          ...articles,
        ];

    setArticles(nextList);
    saveStoredArticles(nextList);
    setForm(EMPTY_FORM);
    toast.success(form.id ? "Artículo actualizado." : "Artículo añadido.");
  }

  function handleEdit(article: VetArticle) {
    setForm({
      id: article.id,
      title: article.title,
      category: article.category,
      summary: article.summary,
      content: article.content,
      imageKey: article.imageKey,
    });
  }

  function handleDelete(id: string) {
    const nextList = articles.filter((item) => item.id !== id);
    setArticles(nextList);
    saveStoredArticles(nextList);
    if (form.id === id) setForm(EMPTY_FORM);
    toast.success("Artículo eliminado.");
  }

  return (
    <section id="consejos" className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Consejos veterinarios
            </h2>
            <p className="mt-2.5 text-base text-muted-foreground">
              Espacio editorial para compartir guías revisadas por el equipo de la clínica. Los
              borradores iniciales son plantillas editables sin recomendaciones médicas inventadas.
            </p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => setAdminOpen(true)}>
            <Settings2 className="h-4 w-4" />
            Gestionar artículos
          </Button>
        </ScrollReveal>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Categorías de consejos">
          {(["Todas", ...ARTICLE_CATEGORIES] as FilterCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={
                selectedCategory === cat
                  ? "cursor-pointer rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground shadow-xs transition-all duration-200"
                  : "cursor-pointer rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-foreground/80 transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {visibleArticles.length === 0 ? (
          <p className="mt-10 rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            No hay artículos publicados en esta categoría todavía. Puedes crear uno desde «Gestionar
            artículos».
          </p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article, idx) => (
              <ScrollReveal key={article.id} delay={(idx % 3) * 80}>
                <article className="card-interactive group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
                  <div className="overflow-hidden">
                    <img
                      src={ARTICLE_IMAGE_MAP[article.imageKey]}
                      alt={article.title}
                      className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 font-medium text-secondary-foreground">
                        {article.category}
                      </span>
                      <span className="text-muted-foreground">{article.updatedAt}</span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold leading-snug text-foreground">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {article.summary}
                    </p>
                  </div>
                  <div className="mt-5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setReadingArticle(article)}
                      className="px-0 text-primary hover:bg-transparent hover:underline"
                    >
                      <BookOpen className="h-4 w-4" />
                      Leer más
                    </Button>
                  </div>
                </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>

      <Dialog open={readingArticle !== null} onOpenChange={(open) => !open && setReadingArticle(null)}>
        <DialogContent className="max-w-xl">
          {readingArticle && (
            <>
              <DialogHeader>
                <p className="text-xs font-medium text-primary">{readingArticle.category}</p>
                <DialogTitle className="font-display text-xl">{readingArticle.title}</DialogTitle>
                <DialogDescription>{readingArticle.updatedAt}</DialogDescription>
              </DialogHeader>
              <img
                src={ARTICLE_IMAGE_MAP[readingArticle.imageKey]}
                alt={readingArticle.title}
                className="h-48 w-full rounded-xl object-cover"
              />
              <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
                {readingArticle.content}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={adminOpen} onOpenChange={setAdminOpen}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Panel de gestión de artículos</DialogTitle>
            <DialogDescription>
              Añade, edita o elimina artículos de consejos veterinarios. Los cambios se guardan en
              este navegador hasta conectar un gestor multiusuario.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveArticle} className="grid gap-3 rounded-xl border border-border bg-cream/60 p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="art-title">Título</Label>
                <Input
                  id="art-title"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="Título del consejo revisado"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="art-cat">Categoría</Label>
                <select
                  id="art-cat"
                  value={form.category}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, category: e.target.value as ArticleCategory }))
                  }
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  {ARTICLE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="art-summary">Resumen breve</Label>
                <Input
                  id="art-summary"
                  value={form.summary}
                  onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
                  placeholder="Descripción corta para la tarjeta"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="art-img">Imagen</Label>
                <select
                  id="art-img"
                  value={form.imageKey}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      imageKey: e.target.value as VetArticle["imageKey"],
                    }))
                  }
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="clinica">Consulta veterinaria</option>
                  <option value="gato">Consulta felina</option>
                  <option value="perro">Atención canina</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="art-content">Contenido completo</Label>
              <Textarea
                id="art-content"
                rows={3}
                value={form.content}
                onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                placeholder="Escribe aquí el texto verificado por el equipo veterinario..."
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button type="submit" size="sm">
                <Plus className="h-4 w-4" />
                {form.id ? "Guardar cambios" : "Añadir artículo"}
              </Button>
              {form.id && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setForm(EMPTY_FORM)}
                >
                  Cancelar edición
                </Button>
              )}
            </div>
          </form>

          <div className="space-y-2">
            <h4 className="font-display text-sm font-semibold text-foreground">
              Artículos actuales ({articles.length})
            </h4>
            {articles.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.category}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Editar ${item.title}`}
                    onClick={() => handleEdit(item)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Eliminar ${item.title}`}
                    onClick={() => handleDelete(item.id)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
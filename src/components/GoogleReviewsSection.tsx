import { useState } from "react";
import { ExternalLink, MessageSquareQuote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { GooglePlaceDetails } from "@/lib/google-places.functions";

interface GoogleReviewsSectionProps {
  placeData: GooglePlaceDetails;
}

function StarRow({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" aria-label={`Valoración ${rating} sobre 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={
            n <= filled
              ? "h-4 w-4 fill-star text-star"
              : "h-4 w-4 text-border"
          }
        />
      ))}
    </div>
  );
}

export function GoogleReviewsSection({ placeData }: GoogleReviewsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const hasReviews = placeData.status === "live" && placeData.reviews.length > 0;

  function toggleExpanded(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="resenas" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScrollReveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Opiniones reales en Google
            </h2>
            <p className="mt-2.5 text-base text-muted-foreground">
              Valoraciones verificadas de familias que confían el cuidado de sus mascotas a{" "}
              {placeData.name}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {placeData.rating !== null && (
              <div className="flex items-center gap-3 rounded-xl border border-border bg-cream px-4 py-2.5">
                <span className="font-display text-2xl font-bold text-foreground">
                  {placeData.rating.toFixed(1)}
                </span>
                <div>
                  <StarRow rating={placeData.rating} />
                  {placeData.userRatingCount !== null && (
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {placeData.userRatingCount} reseñas en Google
                    </p>
                  )}
                </div>
              </div>
            )}

            <Button asChild variant="outline" size="sm">
              <a href={placeData.googleMapsUri} target="_blank" rel="noopener noreferrer">
                Ver en Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </ScrollReveal>

        {hasReviews ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {placeData.reviews.map((review, idx) => {
              const isLong = review.text.length > 260;
              const isExpanded = Boolean(expandedIds[review.id]);
              return (
                <ScrollReveal key={review.id} delay={(idx % 3) * 85}>
                  <article className="card-interactive flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-2xs">
                    <div>
                    <div className="flex items-center justify-between gap-2">
                      <StarRow rating={review.rating} />
                      {review.relativeTime && (
                        <span className="text-xs text-muted-foreground">{review.relativeTime}</span>
                      )}
                    </div>
                    <p
                      className={
                        isExpanded
                          ? "mt-4 text-sm leading-relaxed text-foreground/90"
                          : "mt-4 line-clamp-6 text-sm leading-relaxed text-foreground/90"
                      }
                    >
                      {review.text ? `«${review.text}»` : "Valoración sin comentario escrito."}
                    </p>
                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleExpanded(review.id)}
                        className="mt-2 cursor-pointer text-xs font-medium text-primary hover:underline"
                      >
                        {isExpanded ? "Ver menos" : "Leer reseña completa"}
                      </button>
                    )}
                  </div>

                <div className="mt-5 flex items-center gap-3 border-t border-border/70 pt-4">
                  {review.authorPhotoUri ? (
                    <img
                      src={review.authorPhotoUri}
                      alt={review.authorName}
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-sm font-semibold text-primary">
                      {review.authorName.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {review.authorName}
                    </p>
                    <p className="text-xs text-muted-foreground">Reseña en Google</p>
                  </div>
                </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-border bg-cream/70 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <MessageSquareQuote className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p className="text-sm text-muted-foreground">
                {placeData.errorNote ??
                  "Todavía no hay reseñas disponibles para mostrar desde Google Places."}
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <a href={placeData.googleMapsUri} target="_blank" rel="noopener noreferrer">
                Abrir ficha en Google
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
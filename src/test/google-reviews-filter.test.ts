import { describe, expect, it } from "vitest";

import { filterVisibleReviews, type GoogleReviewItem } from "@/lib/google-places.server";

function review(id: string, rating: number): GoogleReviewItem {
  return {
    id,
    authorName: `Cliente ${id}`,
    authorPhotoUri: null,
    rating,
    relativeTime: "Hace 6 meses",
    text: "Reseña de prueba",
    publishTime: null,
  };
}

describe("filterVisibleReviews", () => {
  it("mantiene solo las reseñas de 5 y 4 estrellas", () => {
    const visible = filterVisibleReviews([
      review("a", 5),
      review("b", 4),
      review("c", 3),
      review("d", 2),
      review("e", 1),
    ]);

    expect(visible.map((r) => r.id)).toEqual(["a", "b"]);
  });

  it("devuelve una lista vacía cuando todas son negativas", () => {
    expect(filterVisibleReviews([review("x", 3), review("y", 1)])).toEqual([]);
  });
});

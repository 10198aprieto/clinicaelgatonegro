export interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorPhotoUri: string | null;
  rating: number;
  relativeTime: string;
  text: string;
  publishTime: string | null;
}

export interface GooglePlaceDetails {
  placeId: string;
  name: string;
  formattedAddress: string | null;
  nationalPhoneNumber: string | null;
  rating: number | null;
  userRatingCount: number | null;
  weekdayDescriptions: string[];
  googleMapsUri: string;
  reviews: GoogleReviewItem[];
  status: "live" | "unavailable";
  errorNote: string | null;
}

export const CLINIC_PLACE_ID = "ChIJ4ZzS2LZtRw0RdaYBRE6BbQ0";

const DEFAULT_MAPS_URI = `https://www.google.com/maps/place/?q=place_id:${CLINIC_PLACE_ID}`;

interface NewPlacesReview {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; photoUri?: string };
}

interface NewPlacesResponse {
  displayName?: { text?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  rating?: number;
  userRatingCount?: number;
  regularOpeningHours?: { weekdayDescriptions?: string[] };
  googleMapsUri?: string;
  reviews?: NewPlacesReview[];
}

interface LegacyPlacesReview {
  author_name?: string;
  profile_photo_url?: string;
  rating?: number;
  relative_time_description?: string;
  text?: string;
  time?: number;
}

interface LegacyPlacesResponse {
  status?: string;
  error_message?: string;
  result?: {
    name?: string;
    formatted_address?: string;
    formatted_phone_number?: string;
    rating?: number;
    user_ratings_total?: number;
    opening_hours?: { weekday_text?: string[] };
    url?: string;
    reviews?: LegacyPlacesReview[];
  };
}

// La web solo muestra valoraciones positivas: 4 y 5 estrellas.
export const MIN_VISIBLE_REVIEW_RATING = 4;

export function filterVisibleReviews(reviews: GoogleReviewItem[]): GoogleReviewItem[] {
  return reviews.filter((review) => review.rating >= MIN_VISIBLE_REVIEW_RATING);
}

function emptyPlaceDetails(errorNote: string): GooglePlaceDetails {
  return {
    placeId: CLINIC_PLACE_ID,
    name: "Clínica Veterinaria El Gato Negro",
    formattedAddress: null,
    nationalPhoneNumber: null,
    rating: null,
    userRatingCount: null,
    weekdayDescriptions: [],
    googleMapsUri: DEFAULT_MAPS_URI,
    reviews: [],
    status: "unavailable",
    errorNote,
  };
}

export async function fetchClinicGooglePlace(apiKey: string | undefined): Promise<GooglePlaceDetails> {
  if (!apiKey) {
    return emptyPlaceDetails("La clave de Google Places no está configurada en el servidor.");
  }

  // 1) Try Places API (New) first
  try {
    const fieldMask = [
      "displayName",
      "formattedAddress",
      "nationalPhoneNumber",
      "rating",
      "userRatingCount",
      "regularOpeningHours.weekdayDescriptions",
      "googleMapsUri",
      "reviews",
    ].join(",");

    const newRes = await fetch(
      `https://places.googleapis.com/v1/places/${CLINIC_PLACE_ID}?languageCode=es`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": fieldMask,
        },
      },
    );

    if (newRes.ok) {
      const data = (await newRes.json()) as NewPlacesResponse;
      const reviews: GoogleReviewItem[] = (data.reviews ?? []).map((rev, idx) => ({
        id: rev.name ?? `review-${idx}`,
        authorName: rev.authorAttribution?.displayName ?? "Cliente de Google",
        authorPhotoUri: rev.authorAttribution?.photoUri ?? null,
        rating: rev.rating ?? 5,
        relativeTime: rev.relativePublishTimeDescription ?? "",
        text: rev.text?.text ?? rev.originalText?.text ?? "",
        publishTime: rev.publishTime ?? null,
      }));

      return {
        placeId: CLINIC_PLACE_ID,
        name: data.displayName?.text ?? "Clínica Veterinaria El Gato Negro",
        formattedAddress: data.formattedAddress ?? null,
        nationalPhoneNumber: data.nationalPhoneNumber ?? null,
        rating: typeof data.rating === "number" ? data.rating : null,
        userRatingCount: typeof data.userRatingCount === "number" ? data.userRatingCount : null,
        weekdayDescriptions: data.regularOpeningHours?.weekdayDescriptions ?? [],
        googleMapsUri: data.googleMapsUri ?? DEFAULT_MAPS_URI,
        reviews: filterVisibleReviews(reviews),
        status: "live",
        errorNote: null,
      };
    }
  } catch (err) {
    console.error("Google Places (New) fetch failed:", err);
  }

  // 2) Fallback to Places API (Legacy) if the user's key only enables Legacy Places Details
  try {
    const fields =
      "name,formatted_address,formatted_phone_number,rating,user_ratings_total,opening_hours,reviews,url";
    const legacyUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${CLINIC_PLACE_ID}&language=es&fields=${fields}&key=${encodeURIComponent(apiKey)}`;
    const legacyRes = await fetch(legacyUrl);

    if (legacyRes.ok) {
      const payload = (await legacyRes.json()) as LegacyPlacesResponse;
      if (payload.status === "OK" && payload.result) {
        const r = payload.result;
        const reviews: GoogleReviewItem[] = (r.reviews ?? []).map((rev, idx) => ({
          id: `legacy-${rev.time ?? idx}`,
          authorName: rev.author_name ?? "Cliente de Google",
          authorPhotoUri: rev.profile_photo_url ?? null,
          rating: rev.rating ?? 5,
          relativeTime: rev.relative_time_description ?? "",
          text: rev.text ?? "",
          publishTime: rev.time ? new Date(rev.time * 1000).toISOString() : null,
        }));

        return {
          placeId: CLINIC_PLACE_ID,
          name: r.name ?? "Clínica Veterinaria El Gato Negro",
          formattedAddress: r.formatted_address ?? null,
          nationalPhoneNumber: r.formatted_phone_number ?? null,
          rating: typeof r.rating === "number" ? r.rating : null,
          userRatingCount: typeof r.user_ratings_total === "number" ? r.user_ratings_total : null,
          weekdayDescriptions: r.opening_hours?.weekday_text ?? [],
          googleMapsUri: r.url ?? DEFAULT_MAPS_URI,
          reviews: filterVisibleReviews(reviews),
          status: "live",
          errorNote: null,
        };
      }
      console.error("Google Places legacy error:", payload.status, payload.error_message);
      return emptyPlaceDetails(
        "No se pudieron cargar las reseñas en este momento. Comprueba que la API de Places esté habilitada para tu clave.",
      );
    }
  } catch (err) {
    console.error("Google Places legacy fetch failed:", err);
  }

  return emptyPlaceDetails("No se pudieron cargar las reseñas de Google en este momento.");
}
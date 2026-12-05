import { createServerFn } from "@tanstack/react-start";
import { fetchClinicGooglePlace, type GooglePlaceDetails } from "./google-places.server";

export type { GooglePlaceDetails, GoogleReviewItem } from "./google-places.server";

export const getClinicGooglePlace = createServerFn({ method: "GET" }).handler(
  async (): Promise<GooglePlaceDetails> => {
    const apiKey = process.env["GOOGLE_API_KEY"];
    return fetchClinicGooglePlace(apiKey);
  },
);
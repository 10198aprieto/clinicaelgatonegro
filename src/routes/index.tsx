import { useState } from "react";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/AboutSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { ClinicFooter } from "@/components/ClinicFooter";
import { ClinicHeader } from "@/components/ClinicHeader";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TipsSection } from "@/components/TipsSection";
import { UrgencyAndContactSection } from "@/components/UrgencyAndContactSection";
import { CLINIC_INFO } from "@/lib/clinic-data";
import { getClinicGooglePlace } from "@/lib/google-places.functions";

const clinicGooglePlaceQueryOptions = queryOptions({
  queryKey: ["clinic-google-place", CLINIC_INFO.placeId],
  queryFn: () => getClinicGooglePlace(),
  staleTime: 1000 * 60 * 30,
});

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(clinicGooglePlaceQueryOptions),
  head: () => ({
    meta: [
      { title: "Clínica Veterinaria El Gato Negro | Veterinario en Arroyo de la Encomienda" },
      {
        name: "description",
        content:
          "Clínica veterinaria en Arroyo de la Encomienda, Valladolid. Medicina general, cirugía, hospitalización, análisis clínicos, radiología, ecografía y peluquería canina y felina.",
      },
      {
        property: "og:title",
        content: "Clínica Veterinaria El Gato Negro | Veterinario en Arroyo de la Encomienda",
      },
      {
        property: "og:description",
        content:
          "Cuidamos de quienes más quieres. Tu clínica veterinaria de confianza en Arroyo de la Encomienda, Valladolid.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ClinicHomePage,
});

function ClinicHomePage() {
  const { data: placeData } = useSuspenseQuery(clinicGooglePlaceQueryOptions);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const address = placeData.formattedAddress ?? CLINIC_INFO.address;
  const phoneDisplay = placeData.nationalPhoneNumber ?? CLINIC_INFO.phoneDisplay;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    name: CLINIC_INFO.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: "C. de Hernando de Soto, 13",
      addressLocality: "Arroyo de la Encomienda",
      addressRegion: "Valladolid",
      postalCode: "47195",
      addressCountry: "ES",
    },
    telephone: phoneDisplay,
    ...(placeData.rating !== null && placeData.userRatingCount !== null
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: placeData.rating,
            reviewCount: placeData.userRatingCount,
          },
        }
      : {}),
  };

  function handleSelectService(serviceTitle: string) {
    setSelectedService(serviceTitle);
    const el = document.getElementById("cita");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ClinicHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <GoogleReviewsSection placeData={placeData} />
        <TipsSection />
        <AppointmentSection preselectedService={selectedService} phoneDisplay={phoneDisplay} />
        <UrgencyAndContactSection placeData={placeData} />
      </main>
      <ClinicFooter address={address} phoneDisplay={phoneDisplay} />
    </div>
  );
}

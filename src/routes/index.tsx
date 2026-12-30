import { createFileRoute } from "@tanstack/react-router";
import { BlockAxis } from "@/components/block-axis";
import { BlockBio } from "@/components/block-bio";
import { BlockBook } from "@/components/block-book";
import { BlockHero } from "@/components/block-hero";
import { BlockPillars } from "@/components/block-pillars";
import { BlockClose, faqEntries } from "@/components/block-close";
import { BlockContact } from "@/components/block-contact";
import { BlockMark } from "@/components/block-mark";
import { BlockStart } from "@/components/block-start";
import { BlockWhy } from "@/components/block-why";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const title = "Diététicien-nutritionniste du sport à Metz | StrongDiet";
const description =
  "Diététicien-nutritionniste du sport à Metz (Moselle, Grand Est). Consultations individuelles et préparation nutritionnelle A2P. Valentin DIAMANTINI.";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.strongdiet-nutrition.com/" }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://www.strongdiet-nutrition.com/" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["ProfessionalService", "MedicalBusiness"],
              "@id": "https://www.strongdiet-nutrition.com/#strongdiet",
              name: "StrongDiet",
              url: "https://www.strongdiet-nutrition.com/",
              description:
                "Accompagnement en nutrition du sport par Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz, au cabinet.",
              telephone: "+33782593110",
              email: "diamantini.nutrition@gmail.com",
              image: "https://www.strongdiet-nutrition.com/og.jpg",
              logo: "https://www.strongdiet-nutrition.com/logo-header.webp",
              priceRange: "75 €",
              medicalSpecialty: "https://schema.org/DietNutrition",
              address: {
                "@type": "PostalAddress",
                streetAddress: "5 rue Xavier Roussel",
                postalCode: "57050",
                addressLocality: "Metz",
                addressRegion: "Grand Est",
                addressCountry: "FR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 49.131063,
                longitude: 6.140436,
              },
              areaServed: [
                { "@type": "City", name: "Metz" },
                { "@type": "AdministrativeArea", name: "Moselle" },
                { "@type": "AdministrativeArea", name: "Grand Est" },
                { "@type": "Country", name: "France" },
              ],
              knowsAbout: [
                "Nutrition du sport",
                "Nutrition du sportif",
                "Biostratégie fonctionnelle",
                "Sports de combat",
                "Endurance",
                "Sports de force",
                "Gestion du poids du sportif",
                "Compétition",
                "Récupération",
                "Compléments alimentaires",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Accompagnements StrongDiet",
                itemListElement: [
                  {
                    "@type": "Offer",
                    name: "Consultation individuelle en nutrition du sport",
                    price: "75",
                    priceCurrency: "EUR",
                  },
                  {
                    "@type": "Offer",
                    name: "Préparation nutritionnelle A2P",
                    description: "Sur devis",
                  },
                ],
              },
              founder: { "@id": "https://www.strongdiet-nutrition.com/#valentin" },
              sameAs: ["https://www.instagram.com/strongdiet_nutrition/"],
            },
            {
              "@type": "Person",
              "@id": "https://www.strongdiet-nutrition.com/#valentin",
              name: "Valentin DIAMANTINI",
              jobTitle: "Diététicien nutritionniste du sport",
              identifier: {
                "@type": "PropertyValue",
                propertyID: "RPPS",
                value: "10007715815",
              },
              hasCredential: [
                {
                  "@type": "EducationalOccupationalCredential",
                  name: "DUT Génie biologique option diététique",
                  recognizedBy: {
                    "@type": "CollegeOrUniversity",
                    name: "IUT Nancy-Brabois",
                  },
                },
                {
                  "@type": "EducationalOccupationalCredential",
                  name: "DIU européen de nutrition clinique et métabolisme",
                },
              ],
              affiliation: {
                "@type": "Organization",
                name: "CREPS de Lorraine",
              },
              worksFor: { "@id": "https://www.strongdiet-nutrition.com/#strongdiet" },
              sameAs: [
                "https://diamantini-nutrition.fr/valentin-diamantini/",
                "https://www.linkedin.com/in/valentin-diamantini/",
                "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini",
                "https://www.madietenligne.fr/annuaire/valentin-diamantini",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://www.strongdiet-nutrition.com/#website",
              url: "https://www.strongdiet-nutrition.com/",
              name: "StrongDiet",
              inLanguage: "fr-FR",
              publisher: { "@id": "https://www.strongdiet-nutrition.com/#strongdiet" },
            },
          ],
        },
      },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": "https://www.strongdiet-nutrition.com/#faq",
          mainEntity: faqEntries().map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        },
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-dvh bg-ink text-fg">
      <SiteHeader />
      <main>
        <BlockHero />
        <BlockAxis />
        <BlockBook />
        <BlockBio />
        <BlockWhy />
        <BlockPillars />
        <BlockStart />
        <BlockContact />
        <BlockMark />
        <BlockClose />
      </main>
      <p className="bg-paper px-5 py-6 text-center text-xs leading-relaxed text-muted sm:px-8">
        StrongDiet, c'est l'accompagnement en nutrition du sport de Valentin DIAMANTINI,
        diététicien-nutritionniste du sport à Metz (Moselle, Grand Est). Les consultations ont lieu
        au cabinet, 5 rue Xavier Roussel, 57050 Metz. Diététicien diplômé d'État, RPPS 10007715815.
        Téléphone : 07 82 59 31 10.
      </p>
      <SiteFooter tone="paper" />
    </div>
  );
}

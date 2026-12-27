import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const title = "Mentions légales | STRONGDIET";
const description =
  "Mentions légales de StrongDiet, site édité par Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz.";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "https://www.strongdiet-nutrition.com/mentions-legales/" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Accueil",
              item: "https://www.strongdiet-nutrition.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Mentions légales",
              item: "https://www.strongdiet-nutrition.com/mentions-legales/",
            },
          ],
        },
      },
    ],
    links: [{ rel: "canonical", href: "https://www.strongdiet-nutrition.com/mentions-legales/" }],
  }),
  component: MentionsPage,
});

function MentionsPage() {
  return (
    <div className="min-h-dvh bg-paper text-ink-fg">
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        <p className="font-display text-xs font-medium uppercase tracking-[0.16em] text-muted">
          StrongDiet
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Mentions légales
        </h1>
        <div className="mt-8 flex flex-col gap-8 text-base leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">Éditeur</h2>
            <p className="mt-3">
              Valentin DIAMANTINI, entrepreneur individuel (EI), diététicien-nutritionniste, nom
              commercial StrongDiet, 5 Rue Xavier Roussel, 57050 Metz, France. Téléphone :{" "}
              <a className="underline underline-offset-4" href="tel:+33782593110">
                07 82 59 31 10
              </a>
              . E-mail :{" "}
              <a className="underline underline-offset-4" href="mailto:diamantini.nutrition@gmail.com">
                diamantini.nutrition@gmail.com
              </a>
              . RNE
              894 443 696. SIREN 894 443 696. SIRET (siège) 894 443 696 00022. APE 86.90F.
              Profession libérale non inscrite au RCS ni au RM.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">
              Profession réglementée
            </h2>
            <p className="mt-3">
              Diététicien, articles L. 4371-1 et suivants du Code de la santé publique. Titre
              protégé (articles L. 4371-2 et L. 4372-2). Il n'existe pas d'ordre professionnel.
              RPPS 10007715815. Diplôme : DUT Génie biologique option diététique, IUT
              Nancy-Brabois.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">
              Directeur de la publication
            </h2>
            <p className="mt-3">Le directeur de la publication est Valentin DIAMANTINI.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">Hébergeur</h2>
            <p className="mt-3">
              GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.
              Téléphone : +1 877 448 4820. Site :{" "}
              <a
                className="underline underline-offset-4"
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://github.com
              </a>
              . Le site est publié via GitHub Pages.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">
              Propriété intellectuelle
            </h2>
            <p className="mt-3">
              L'ensemble des contenus de ce site (textes, images, logos, éléments graphiques) est
              protégé par le droit de la propriété intellectuelle. Toute reproduction,
              représentation ou exploitation, totale ou partielle, sans autorisation écrite de
              Valentin DIAMANTINI est interdite, sauf exceptions prévues par la loi.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">
              Avertissement santé
            </h2>
            <p className="mt-3">
              Les informations publiées sur ce site sont générales. Elles ne remplacent pas une
              consultation individuelle et ne constituent pas un avis médical personnalisé. Un
              accompagnement nutritionnel est proposé après un échange adapté à votre situation.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">Avis Google</h2>
            <p className="mt-3">
              Les avis éventuellement publiés sur la fiche Google de StrongDiet expriment
              l'opinion de leurs auteurs. Ils ne constituent pas un engagement de résultat. Vous
              pouvez signaler un avis en appelant le 07 82 59 31 10 ou en écrivant à l'éditeur.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">
              Règlement des litiges
            </h2>
            <p className="mt-3">
              En cas de litige, vous pouvez contacter l'éditeur par e-mail ou au 07 82 59 31 10.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold tracking-tight">
              Données personnelles
            </h2>
            <p className="mt-3">
              Le traitement des données personnelles est décrit dans la{" "}
              <Link
                to="/confidentialite/"
                className="underline underline-offset-4"
              >
                politique de confidentialité
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <SiteFooter tone="paper" />
    </div>
  );
}

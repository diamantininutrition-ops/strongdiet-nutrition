import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "@/styles/a-propos.css";

const title = "À propos de Valentin DIAMANTINI, diététicien du sport | STRONGDIET";
const description =
  "Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz : CREPS de Nancy, Grand INSEP, pôles France, athlètes olympiques, diplômes et RPPS.";
const canonical = "https://www.strongdiet-nutrition.com/a-propos/";
const updated = "2026-12-28";

const sameAs = [
  "https://diamantini-nutrition.fr/valentin-diamantini/",
  "https://www.linkedin.com/in/valentin-diamantini/",
  "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini",
  "https://www.madietenligne.fr/annuaire/valentin-diamantini",
];

const faq = [
  {
    q: "Qui est Valentin DIAMANTINI ?",
    a: "Valentin DIAMANTINI est diététicien-nutritionniste du sport à Metz. StrongDiet est son activité dédiée à la nutrition du sport, au cabinet, 5 rue Xavier Roussel, 57050 Metz. Diététicien diplômé d'État, RPPS 10007715815.",
  },
  {
    q: "Quels sont les diplômes de Valentin Diamantini ?",
    a: "DUT Génie biologique, option Diététique, IUT Nancy-Brabois ; DIU européen de nutrition clinique et métabolisme, Université Paris-Descartes ; Diplôme interuniversitaire Nutrition et activités physiques et sportives (DIU NAPS), Université de Reims Champagne-Ardenne.",
  },
  {
    q: "Avec quelles structures sportives travaille Valentin Diamantini ?",
    a: "Il intervient auprès du CREPS de Nancy, où il est diététicien-nutritionniste du sport référent, notamment auprès du rugby et des sports collectifs, ainsi que du Grand INSEP, du Pôle France Aviron, du Pôle France Boxe, du Pôle France Tir à l'arc, du Pôle Espoir Judo et de l'Olympique de Boxe Annecy, et accompagne des athlètes olympiques.",
  },
  {
    q: "Quelle est la différence entre StrongDiet et Diamantini Nutrition ?",
    a: "StrongDiet est l'activité de Valentin DIAMANTINI dédiée à la nutrition du sport. Diamantini Nutrition est son cabinet de diététique généraliste à Metz, pour la perte de poids, le surpoids, l'obésité et les troubles digestifs.",
  },
  {
    q: "Combien de sportifs Valentin Diamantini a-t-il accompagnés ?",
    a: "Plus de 500 sportifs accompagnés, avec 8 ans d'expérience, des sportifs amateurs aux athlètes olympiques et de haut niveau.",
  },
];

const booking =
  "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini/booking/motives?specialityId=414&placeId=practice-170936&motiveCategoryIds%5B%5D=468601&pid=practice-170936";

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://www.strongdiet-nutrition.com/a-propos/#profilepage",
      url: canonical,
      name: "À propos de Valentin DIAMANTINI, diététicien-nutritionniste du sport | STRONGDIET",
      description:
        "Parcours de Valentin DIAMANTINI en nutrition du sport et du haut niveau : CREPS de Nancy, Grand INSEP, Pôle France Aviron, Pôle France Boxe, Pôle France Tir à l'arc, Pôle Espoir Judo, Olympique de Boxe Annecy, rugby et sports collectifs.",
      inLanguage: "fr-FR",
      isPartOf: { "@id": "https://www.strongdiet-nutrition.com/#website" },
      about: { "@id": "https://www.strongdiet-nutrition.com/#valentin" },
      mainEntity: { "@id": "https://www.strongdiet-nutrition.com/#valentin" },
      primaryImageOfPage: { "@id": "https://www.strongdiet-nutrition.com/a-propos/#portrait" },
      breadcrumb: { "@id": "https://www.strongdiet-nutrition.com/a-propos/#breadcrumb" },
      dateCreated: "2026-12-28T15:00:00+01:00",
      dateModified: "2026-12-28T15:00:00+01:00",
    },
    {
      "@type": "Person",
      "@id": "https://www.strongdiet-nutrition.com/#valentin",
      name: "Valentin DIAMANTINI",
      jobTitle: "Diététicien nutritionniste du sport",
      description:
        "Valentin DIAMANTINI est diététicien-nutritionniste du sport à Metz (StrongDiet). Il accompagne des sportifs amateurs, des compétiteurs et des athlètes de haut niveau, dont des athlètes olympiques, et intervient auprès de structures de haut niveau : CREPS de Nancy (diététicien-nutritionniste du sport référent, rugby et sports collectifs), Grand INSEP, Pôle France Aviron, Pôle France Boxe, Pôle France Tir à l'arc, Pôle Espoir Judo et Olympique de Boxe Annecy. Plus de 500 sportifs accompagnés. Il travaille avec des encadrants du haut niveau : Aziz Kassar (SERF Grand Est, rugby), Gilles Topandé-Makombo (entraîneur national et Team Manager, Pôle France Relève FFTA, Nancy), Maxime Guilhem et Maxime Goisset (Pôle France Relève et Espoir aviron, zone Nord-Est) et Eddy Riva (conseiller « Optimisation de la performance » à la Maison Régionale de la Performance, CREPS de Nancy). Son parcours clinique complet (perte de poids, surpoids, obésité, troubles digestifs) est présenté sur Diamantini Nutrition.",
      url: canonical,
      image: { "@id": "https://www.strongdiet-nutrition.com/a-propos/#portrait" },
      identifier: { "@type": "PropertyValue", propertyID: "RPPS", value: "10007715815" },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "DUT Génie biologique option diététique",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "IUT Nancy-Brabois" },
        },
        {
          "@type": "EducationalOccupationalCredential",
          name: "DIU européen de nutrition clinique et métabolisme",
          recognizedBy: { "@type": "CollegeOrUniversity", name: "Université Paris-Descartes" },
        },
      ],
      affiliation: [
        {
          "@type": "Organization",
          name: "CREPS de Lorraine",
          alternateName: "CREPS de Nancy",
          url: "https://www.creps-nancy.fr/creps.equipe",
        },
        { "@type": "SportsOrganization", name: "Pôle France Aviron" },
        { "@type": "SportsOrganization", name: "Pôle France Boxe" },
        { "@type": "SportsOrganization", name: "Pôle France Tir à l'arc" },
        { "@type": "SportsOrganization", name: "Pôle Espoir Judo" },
        {
          "@type": "SportsOrganization",
          name: "Olympique de Boxe Annecy",
          url: "https://olympiquedeboxeannecy.com/",
        },
      ],
      knowsAbout: [
        "Nutrition du sport",
        "Nutrition du sportif de haut niveau",
        "Performance sportive",
        "Préparation nutritionnelle à la compétition",
        "Récupération",
        "Hydratation du sportif",
        "Gestion du poids du sportif",
        "Compléments alimentaires et prévention du dopage",
        "Sports de combat",
        "Cutting et gestion du poids de catégorie",
        "Endurance",
        "Aviron",
        "Tir à l'arc",
        "Sports de force",
        "Rugby",
        "Sports collectifs",
        "Biostratégie fonctionnelle",
        "Nutrition clinique",
        "Perte de poids",
        "Surpoids et obésité",
        "Troubles digestifs",
        "Marche athlétique",
        "Nutrition de l'athlète féminine",
        "Faible disponibilité énergétique",
        "Nutrient timing",
        "Protéines végétales et performance",
      ],
      worksFor: { "@id": "https://www.strongdiet-nutrition.com/#strongdiet" },
      subjectOf: {
        "@type": "WebPage",
        name: "COLLOQUE ANTIDOPAGE - NOVEMBRE 2026 - LARGE - Ligue d’Athlétisme Région Grand-Est",
        url: "https://large.athle.fr/2026/10/22/colloque-antidopage-novembre-2026/",
      },
      sameAs,
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.strongdiet-nutrition.com/a-propos/#portrait",
      url: "https://www.strongdiet-nutrition.com/portrait.webp",
      contentUrl: "https://www.strongdiet-nutrition.com/portrait.webp",
      width: 768,
      height: 1152,
      caption: "Valentin Diamantini, diététicien-nutritionniste du sport",
    },
    {
      "@type": ["ProfessionalService", "MedicalBusiness"],
      "@id": "https://www.strongdiet-nutrition.com/#strongdiet",
      name: "StrongDiet",
      url: "https://www.strongdiet-nutrition.com/",
      founder: { "@id": "https://www.strongdiet-nutrition.com/#valentin" },
      sameAs: ["https://www.instagram.com/strongdiet_nutrition/"],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.strongdiet-nutrition.com/a-propos/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: "https://www.strongdiet-nutrition.com/",
        },
        { "@type": "ListItem", position: 2, name: "À propos", item: canonical },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.strongdiet-nutrition.com/a-propos/#faq",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    links: [{ rel: "canonical", href: canonical }],
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { "script:ld+json": graph },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="ap">
      <SiteHeader />
      <main>
        <header className="ap-hero">
          <div className="ap-wrap ap-hero-grid">
            <div>
              <nav className="ap-crumbs" aria-label="Fil d'Ariane">
                <a href="/">Accueil</a>
                <span aria-hidden="true">›</span>
                <span>À propos</span>
              </nav>
              <h1>
                <span className="ap-hero-name">Valentin </span>
                <span className="ap-hero-name ap-red">DIAMANTINI</span>
                <span className="sr-only">, </span>
                <span className="ap-hero-role">diététicien-nutritionniste du sport</span>
              </h1>
              <div className="ap-rule" aria-hidden="true" />
              <p className="ap-chapo">
                Je suis Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz, et StrongDiet
                est mon activité dédiée à la nutrition du sport. J'accompagne des sportifs amateurs,
                des compétiteurs et des athlètes de haut niveau, dont des athlètes olympiques : plus
                de 500 sportifs accompagnés. J'interviens auprès de structures de haut niveau comme le
                CREPS de Nancy, le Grand INSEP, le Pôle France Aviron, le Pôle France Boxe, le Pôle
                France Tir à l'arc, le Pôle Espoir Judo et l'Olympique de Boxe Annecy. Diététicien
                diplômé d'État, RPPS 10007715815.
              </p>
              <p className="ap-meta">
                <span>
                  <span className="ap-pin" aria-hidden="true">
                    ●
                  </span>
                  Metz, Moselle
                </span>
                <span>RPPS 10007715815</span>
              </p>
            </div>
            <div className="ap-portrait-stage">
              <div className="ap-slash" aria-hidden="true" />
              <img
                src="/portrait.webp"
                srcSet="/portrait-384.webp 384w, /portrait-576.webp 576w, /portrait.webp 768w"
                sizes="(min-width: 1024px) 448px, 80vw"
                width={768}
                height={1152}
                alt="Valentin Diamantini, diététicien-nutritionniste du sport"
                fetchPriority="high"
                className="ap-portrait"
              />
            </div>
          </div>
        </header>

        <section className="ap-brief" aria-labelledby="en-bref">
          <div className="ap-wrap ap-brief-grid">
            <div>
              <h2 id="en-bref" className="ap-kicker">
                En <span className="ap-red">bref</span>
              </h2>
              <div className="ap-rule" aria-hidden="true" />
              <p className="ap-stat">
                +500
                <small>sportifs accompagnés</small>
              </p>
            </div>
            <dl className="ap-dl">
              <div className="ap-row">
                <dt>Nom</dt>
                <dd>Valentin DIAMANTINI</dd>
              </div>
              <div className="ap-row">
                <dt>Titre</dt>
                <dd>Diététicien-nutritionniste du sport (StrongDiet), RPPS 10007715815</dd>
              </div>
              <div className="ap-row">
                <dt>Cabinet</dt>
                <dd>5 rue Xavier Roussel, 57050 Metz</dd>
              </div>
              <div className="ap-row">
                <dt>Structures sportives</dt>
                <dd>
                  CREPS de Nancy (diététicien-nutritionniste du sport référent ; rugby et sports
                  collectifs), Grand INSEP, Pôle France Aviron, Pôle France Boxe, Pôle France Tir à
                  l'arc, Pôle Espoir Judo, Olympique de Boxe Annecy
                </dd>
              </div>
              <div className="ap-row">
                <dt>Spécialités</dt>
                <dd>
                  Nutrition du sport, performance, compétition, récupération, hydratation, gestion du
                  poids du sportif, sports de combat, endurance, sports de force, rugby et sports
                  collectifs
                </dd>
              </div>
              <div className="ap-row">
                <dt>Parcours clinique complet</dt>
                <dd>Diamantini Nutrition : perte de poids, surpoids, obésité, troubles digestifs</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="ap-dark" aria-labelledby="haut-niveau">
          <div className="ap-wrap">
            <div className="ap-xp-head">
              <div>
                <h2 id="haut-niveau" className="ap-title">
                  Mon expérience auprès des sportifs de <span className="ap-red">haut niveau</span>
                </h2>
                <div className="ap-rule" aria-hidden="true" />
                <p className="ap-lead">
                  J'interviens auprès de structures de haut niveau, en suivi individuel des athlètes
                  comme dans des projets d'optimisation de la performance.
                </p>
              </div>
              <figure className="ap-visual ap-visual-cut">
                <img
                  src="/a-propos/aviron.webp"
                  alt="Illustration d'un équipage d'aviron. Visuel de thème, sans lien avec une équipe citée."
                  width={701}
                  height={561}
                />
              </figure>
            </div>
            <div className="ap-xp-list">
              <article>
                <p className="ap-index">01 / 09</p>
                <h3>CREPS de Nancy</h3>
                <p>
                  Au CREPS de Nancy (CREPS de Lorraine), je suis diététicien-nutritionniste du sport
                  référent. Mes missions :
                </p>
                <ul>
                  <li>
                    Élaboration de dispositifs d'optimisation des performances physiques et sportives
                    chez les jeunes sportifs, autour de l'hydratation, de l'alimentation et des choix
                    alimentaires, dans une visée d'éducation nutritionnelle.
                  </li>
                  <li>Suivi diététique de jeunes sportifs.</li>
                  <li>Projets internes, consultations individuelles et interventions collectives.</li>
                  <li>
                    Accompagnement des professionnels et sensibilisation à la nutrition du sportif.
                  </li>
                </ul>
              </article>
              <article>
                <p className="ap-index">02 / 09</p>
                <h3>Rugby et sports collectifs</h3>
                <p>Au CREPS de Nancy, j'accompagne aussi le rugby et les sports collectifs :</p>
                <ul>
                  <li>Interventions collectives.</li>
                  <li>Suivi des sportifs.</li>
                </ul>
              </article>
              <article>
                <p className="ap-index">03 / 09</p>
                <h3>Pôle France Aviron</h3>
                <p>Je suis diététicien du Pôle France Aviron. Mes missions :</p>
                <ul>
                  <li>Suivi des athlètes de haut niveau.</li>
                  <li>
                    Élaboration des recommandations nutritionnelles pour la pratique de l'aviron en
                    équipe de France.
                  </li>
                  <li>
                    Optimisation nutritionnelle pour la prévention des blessures et la performance.
                  </li>
                  <li>Conseil sur l'usage des compléments alimentaires.</li>
                </ul>
              </article>
              <article>
                <p className="ap-index">04 / 09</p>
                <h3>Pôle France Boxe</h3>
                <p>
                  Au Pôle France Boxe, je mets en place des protocoles de nutrition pour les jeunes
                  athlètes, notamment sur :
                </p>
                <ul>
                  <li>La récupération.</li>
                  <li>La gestion du poids.</li>
                </ul>
              </article>
              <article>
                <p className="ap-index">05 / 09</p>
                <h3>Pôle France Tir à l'arc</h3>
                <p>
                  Au Pôle France Tir à l'arc, j'élabore les recommandations nutritionnelles pour la
                  pratique du tir à l'arc en équipe de France, avec un travail sur :
                </p>
                <ul>
                  <li>L'optimisation des performances cognitives.</li>
                  <li>La gestion du sommeil chez l'athlète de haut niveau.</li>
                  <li>L'hydratation.</li>
                </ul>
              </article>
              <article>
                <p className="ap-index">06 / 09</p>
                <h3>Pôle Espoir Judo</h3>
                <p>J'interviens et j'accompagne les sportifs du Pôle Espoir Judo.</p>
              </article>
              <article>
                <p className="ap-index">07 / 09</p>
                <h3>Olympique de Boxe Annecy</h3>
                <p>
                  À l'Olympique de Boxe Annecy, je suis nutritionniste du sport référent. Ma mission :
                </p>
                <ul>
                  <li>Prise en charge des sportifs et athlètes de haut niveau du club.</li>
                </ul>
              </article>
              <article>
                <p className="ap-index">08 / 09</p>
                <h3>Grand INSEP</h3>
                <p>
                  Je participe à des projets d'optimisation de la performance en France avec le Grand
                  INSEP, notamment :
                </p>
                <ul>
                  <li>L'élaboration d'un livret posant les recommandations.</li>
                  <li>La création d'un guide à destination des sportifs de haut niveau.</li>
                </ul>
              </article>
              <article>
                <p className="ap-index">09 / 09</p>
                <h3>Athlètes olympiques, professionnels et sportifs de tous niveaux</h3>
                <p>
                  Depuis plusieurs années, j'accompagne des sportifs amateurs, compétiteurs et
                  athlètes de haut niveau dans leur préparation nutritionnelle, dont des athlètes
                  olympiques et professionnels.
                </p>
                <p>
                  J'accompagne aussi des combattants professionnels dans leur préparation
                  nutritionnelle, notamment sur :
                </p>
                <ul>
                  <li>La gestion du poids de catégorie.</li>
                  <li>Le cutting, encadré et sécurisé.</li>
                  <li>La stratégie de réhydratation et de recharge glucidique après la pesée.</li>
                  <li>Le maintien de la performance et de la récupération en combat.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="ap-light" aria-labelledby="encadrants">
          <div className="ap-wrap">
            <h2 id="encadrants" className="ap-title ap-center">
              Les <span className="ap-red">encadrants du haut niveau</span>
              <br /> avec qui je travaille
            </h2>
            <p className="ap-lead" style={{ margin: "1.2rem auto 0", textAlign: "center" }}>
              Je travaille avec des encadrants et responsables du haut niveau, en rugby, en aviron, en
              tir à l'arc et à la Maison Régionale de la Performance Grand Est.
            </p>
            <div className="ap-coach-grid">
              <figure className="ap-photo">
                <img
                  src="/a-propos/rugby.webp"
                  alt="Illustration d'une équipe de rugby. Visuel de thème, sans lien avec une équipe citée."
                  width={701}
                  height={561}
                />
              </figure>
              <div>
                <details className="ap-acc">
                  <summary>
                    <span>
                      <strong>Aziz Kassar</strong>
                      <small>Rugby</small>
                    </span>
                    <Sign />
                  </summary>
                  <div className="ap-body">
                    <p>
                      Je mène un projet de nutrition pour les joueuses du Sport Études Régional
                      Féminin (SERF Grand Est) avec Aziz Kassar, manager du SERF Grand Est à la Ligue
                      régionale Grand Est de rugby. Ancien international tunisien de rugby, à XV et à
                      7, il a porté le maillot de l'équipe de Tunisie pendant quinze ans et participé
                      trois fois aux éliminatoires de la Coupe du monde. En France, il a notamment
                      disputé une demi-finale du championnat de France Crabos avec Voiron et joué
                      cinq saisons au LOU.
                    </p>
                  </div>
                </details>
                <details className="ap-acc">
                  <summary>
                    <span>
                      <strong>Gilles Topandé-Makombo</strong>
                      <small>Tir à l'arc</small>
                    </span>
                    <Sign />
                  </summary>
                  <div className="ap-body">
                    <p>
                      Je travaille avec Gilles Topandé-Makombo, conseiller technique national,
                      entraîneur national, responsable du Pôle France Relève de la Fédération
                      française de tir à l'arc à Nancy, et Team Manager, sur le protocole nutritionnel
                      des archers du pôle.
                    </p>
                  </div>
                </details>
                <details className="ap-acc">
                  <summary>
                    <span>
                      <strong>Maxime Guilhem</strong>
                      <small>Aviron</small>
                    </span>
                    <Sign />
                  </summary>
                  <div className="ap-body">
                    <p>
                      Je travaille avec Maxime Guilhem, conseiller technique national, entraîneur du
                      Pôle France Relève et Espoir aviron, zone Nord-Est, et coordonnateur du match
                      France / Grande-Bretagne, notamment sur les supports de nutrition des rameurs du
                      pôle de Nancy. Ancien rameur français de haut niveau, il a été titré aux
                      championnats de France et sélectionné en équipe de France, en catégorie poids
                      léger.
                    </p>
                  </div>
                </details>
                <details className="ap-acc">
                  <summary>
                    <span>
                      <strong>Maxime Goisset</strong>
                      <small>Aviron</small>
                    </span>
                    <Sign />
                  </summary>
                  <div className="ap-body">
                    <p>
                      Je travaille avec Maxime Goisset, conseiller technique national et entraîneur du
                      Pôle France Relève et Espoir aviron, zone Nord-Est. Ancien rameur international,
                      il a été médaillé d'argent (2007) et de bronze (2006) aux championnats du monde
                      en quatre de couple poids légers, médaillé de bronze aux championnats d'Europe
                      2009 en deux de couple poids légers, et 11e des Jeux olympiques de Pékin 2008.
                      Chez les moins de 23 ans, il a été champion du monde 2007 en deux de couple poids
                      légers et vice-champion du monde 2006 en skiff poids légers.
                    </p>
                  </div>
                </details>
                <details className="ap-acc">
                  <summary>
                    <span>
                      <strong>Eddy Riva</strong>
                      <small>Maison Régionale de la Performance</small>
                    </span>
                    <Sign />
                  </summary>
                  <div className="ap-body">
                    <p>
                      Je travaille avec Eddy Riva, conseiller « Optimisation de la performance » au
                      sein de la cellule haute performance (CHNHP / Maison Régionale de la Performance)
                      du CREPS de Nancy, conseiller technique sportif (CTS) et responsable du Pôle
                      France Marche de la Fédération française d'athlétisme, notamment sur un projet
                      d'hydratation au CREPS de Nancy. Ancien marcheur international, sélectionné 21
                      fois en équipe de France A, il a été vice-champion du monde par équipe du 50 km
                      marche à la Coupe du monde de marche de Turin en 2002, et a participé deux fois
                      aux Jeux olympiques, à Athènes 2004 et à Pékin 2008.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>

        <section className="ap-dark" aria-labelledby="diplomes">
          <div className="ap-wrap ap-dip-grid">
            <div>
              <h2 id="diplomes" className="ap-title">
                Mes <span className="ap-red">diplômes</span> et mon cadre professionnel
              </h2>
              <div className="ap-rule" aria-hidden="true" />
              <p>
                Je suis diététicien-nutritionniste, titre protégé, inscrit au RPPS sous le numéro
                10007715815, et je suis le DIU Nutrition et activités physiques et sportives (DIU
                NAPS).
              </p>
              <div className="ap-shield">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    d="M24 4 40 10v12c0 10-6.8 16.8-16 20C14.8 38.8 8 32 8 22V10L24 4Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                  <path
                    d="m16 24 5 5 11-12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
                <p>
                  <strong>RPPS 10007715815</strong>
                  <span>Diététicien, titre protégé</span>
                </p>
              </div>
              <p className="ap-legal">
                Diététicien, titre protégé (articles L. 4371-2 et L. 4372-2 du Code de la santé
                publique). RPPS 10007715815.{" "}
                <a href="/mentions-legales/">Mentions légales</a>
              </p>
            </div>
            <div>
              <article className="ap-dip-item">
                <h3>DUT Génie biologique, option Diététique</h3>
                <p>IUT Nancy-Brabois, Université de Lorraine.</p>
              </article>
              <article className="ap-dip-item">
                <h3>DIU européen de nutrition clinique et métabolisme</h3>
                <p>Université Paris-Descartes.</p>
              </article>
              <article className="ap-dip-item">
                <h3>
                  Diplôme interuniversitaire Nutrition et activités physiques et sportives (DIU NAPS)
                </h3>
                <p>
                  Université de Reims Champagne-Ardenne, UFR STAPS : formation dédiée à la nutrition
                  appliquée à l'activité physique et au sport (métabolisme et dépense énergétique,
                  glucides, lipides et protéines, hydratation du sportif, périodisation nutritionnelle,
                  troubles digestifs du sportif, nutrition du sportif de haut niveau). Il fait partie
                  des formations en nutrition du sport recommandées par la SFNS et reconnues à
                  l'échelle internationale.
                </p>
              </article>
              <article className="ap-dip-item">
                <h3>Programme Life Long Learning</h3>
                <p>ESPEN.</p>
              </article>
              <article className="ap-dip-item">
                <h3>Enseignant vacataire au BUT Diététique</h3>
                <p>IUT Nancy-Brabois.</p>
              </article>
            </div>
          </div>
          <div className="ap-wrap ap-ce">
            <h3>Formations continues internationales en nutrition du sport (GSSI / ASN)</h3>
            <p>
              J'ai suivi des formations continues internationales en ligne en nutrition du sport,
              proposées par le Gatorade Sports Science Institute (GSSI) et l'American Society for
              Nutrition (ASN) :
            </p>
            <ul>
              <li>
                GSSI (Gatorade Sports Science Institute) : Expert Panel Presentations en nutrition du
                sport (nutrient timing, carences chez l'athlète, athlète féminine, créatine et
                protéines de lactosérum). Lien :{" "}
                <a
                  href="https://www.gssiweb.org/en/expert-panel/expert-panel-presentations/sports-nutrition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.gssiweb.org/en/expert-panel/expert-panel-presentations/sports-nutrition
                </a>
              </li>
              <li>
                ASN / GSSI : Fueling for Performance : Optimizing Nutrition for Health & Athletic
                Success (faible disponibilité énergétique, régimes populaires, nutrition et
                hydratation de l'athlète féminine). Lien :{" "}
                <a
                  href="https://discover.nutrition.org/content/fueling-performance-optimizing-nutrition-health-athletic-success-recording"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://discover.nutrition.org/content/fueling-performance-optimizing-nutrition-health-athletic-success-recording
                </a>
              </li>
              <li>
                ASN / GSSI : Plant-Based Nutrition and Human Performance (protéines végétales,
                physiologie musculaire, récupération et athlète féminine). Lien :{" "}
                <a
                  href="https://discover.nutrition.org/content/sponsored-webinar-plant-based-nutrition-and-human-performance-evidence-application-and-0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://discover.nutrition.org/content/sponsored-webinar-plant-based-nutrition-and-human-performance-evidence-application-and-0
                </a>
              </li>
              <li>
                ASN DiscoverNUTRITION : What's New in Dietary Protein? Optimal Intakes for Metabolic
                Health and Beyond (apports protéiques optimaux et santé métabolique). Lien :{" "}
                <a
                  href="https://discover.nutrition.org/content/sponsored-satellite-program-whats-new-dietary-protein-optimal-intakes-metabolic-health-and"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://discover.nutrition.org/content/sponsored-satellite-program-whats-new-dietary-protein-optimal-intakes-metabolic-health-and
                </a>
              </li>
              <li>
                GSSI : The Female Athlete : Energy and Nutrition Issues (glucides, métabolisme
                énergétique et faible disponibilité énergétique chez la sportive). Lien :{" "}
                <a
                  href="https://www.gssiweb.org/toolbox/continuing-education/coursecatalog?organization=&type=2&topic=Athlete+Health&order="
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://www.gssiweb.org/toolbox/continuing-education/coursecatalog?organization=&type=2&topic=Athlete+Health&order=
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="ap-light" aria-labelledby="approche">
          <div className="ap-wrap ap-center">
            <h2 id="approche" className="ap-title">
              Mon approche de la <span className="ap-red">nutrition du sport</span>
            </h2>
            <div className="ap-rule" aria-hidden="true" />
            <p className="ap-lead" style={{ marginInline: "auto" }}>
              Ma méthode, la biostratégie fonctionnelle, analyse le fonctionnement de ton corps pour
              construire la stratégie nutritionnelle la plus adaptée à ton profil.
            </p>
            <p style={{ marginTop: "0.8rem" }}>Elle repose sur trois piliers.</p>
            <div className="ap-pillars">
              <article className="ap-pillar">
                <div className="ap-slab">
                  <div>
                    <b>01</b>
                    <strong>Analyse</strong>
                  </div>
                </div>
                <p>
                  Disponibilité énergétique, capacité de récupération, réponse aux charges
                  d'entraînement, à partir de tes données d'entraînement et de tes marqueurs de
                  récupération.
                </p>
              </article>
              <article className="ap-pillar">
                <div className="ap-slab">
                  <div>
                    <b>02</b>
                    <strong>Adaptation</strong>
                  </div>
                </div>
                <p>
                  Ajustement des apports, de l'organisation des repas et des protocoles selon tes
                  objectifs, tes entraînements, tes échéances et tes contraintes réelles.
                </p>
              </article>
              <article className="ap-pillar">
                <div className="ap-slab ap-slab-gold">
                  <div>
                    <b>03</b>
                    <strong>Performance</strong>
                  </div>
                </div>
                <p>Une stratégie alignée sur les exigences de ta discipline, pensée pour durer.</p>
              </article>
            </div>
            <p className="ap-note" style={{ maxWidth: "46rem", margin: "1.8rem auto 0", color: "#333" }}>
              Objectifs travaillés : performance, récupération, compétition, hydratation, gestion du
              poids du sportif, compléments alimentaires. Pas de régime restrictif : des ajustements
              progressifs, à partir de tes habitudes et de ta pratique.
            </p>
          </div>
        </section>

        <section className="ap-dark" aria-labelledby="disciplines">
          <div className="ap-wrap ap-center">
            <h2 id="disciplines" className="ap-title">
              Les <span className="ap-red">disciplines</span> que j'accompagne
            </h2>
            <p className="ap-lead" style={{ margin: "1rem auto 0", color: "#dedede" }}>
              Combat, endurance et sports de force.
            </p>
            <div className="ap-disciplines">
              <figure className="ap-discipline">
                <img src="/a-propos/combat.webp" alt="" width={724} height={724} />
                <figcaption>Combat</figcaption>
              </figure>
              <figure className="ap-discipline">
                <img src="/a-propos/endurance.webp" alt="" width={724} height={724} />
                <figcaption>Endurance</figcaption>
              </figure>
              <figure className="ap-discipline">
                <img src="/a-propos/force.webp" alt="" width={724} height={724} />
                <figcaption>Sports de force</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="ap-light" aria-labelledby="ensemble">
          <div className="ap-wrap ap-center">
            <h2 id="ensemble" className="ap-title">
              Deux façons de <span className="ap-red">travailler ensemble</span>
            </h2>
            <div className="ap-offers">
              <article className="ap-card ap-card-light">
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                  <rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="#e10600" strokeWidth="1.7" />
                  <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" fill="none" stroke="#e10600" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="m8.2 14.2 2.1 2.1 5-5" fill="none" stroke="#e10600" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                <h3>Consultation individuelle</h3>
                <p>1 heure, 75 €, pour un besoin précis.</p>
                <p className="ap-price">
                  75 € <span>/ 1 heure</span>
                </p>
                <a className="ap-btn ap-btn-dark" href="/#produits">
                  Voir la consultation <span aria-hidden="true">→</span>
                </a>
              </article>
              <article className="ap-card ap-card-dark">
                <img src="/logo-a2p.png" alt="" width={48} height={48} style={{ height: "2.2rem", width: "auto" }} />
                <h3>
                  Préparation nutritionnelle <span className="ap-gold-word">A2P</span>
                </h3>
                <p>Sur devis, pour une préparation planifiée.</p>
                <p className="ap-price">Sur devis</p>
                <a className="ap-btn ap-btn-gold" href="/preparation-a2p/">
                  Découvrir la préparation A2P <span aria-hidden="true">→</span>
                </a>
              </article>
            </div>
            <p className="ap-place">
              <span className="ap-pin" aria-hidden="true">
                ●
              </span>
              Les consultations ont lieu au cabinet, 5 rue Xavier Roussel, 57050 Metz.
            </p>
          </div>
        </section>

        <section className="ap-dark" aria-labelledby="confiance">
          <div className="ap-wrap">
            <h2 id="confiance" className="ap-title ap-center">
              Ils m'ont fait <span className="ap-red">confiance</span>
            </h2>
            <div className="ap-quotes">
              <figure className="ap-quote">
                <div className="ap-quote-mark" aria-hidden="true">
                  “
                </div>
                <blockquote>
                  <p>
                    On m'a recommandé Valentin pour mon suivi diététique dans le sport de haut niveau
                    (Championnat d'Europe, Championnats du monde, Jeux Olympiques). Je peux le
                    recommander à mon tour ! C'est un professionnel qui est à l'écoute et donne
                    beaucoup d'explications et de recommandations concrètes pour s'améliorer. Le suivi
                    est très complet ! J'ai vu l'évolution et de réels résultats. Merci !
                  </p>
                </blockquote>
                <figcaption>
                  <strong>Auriana L.</strong>
                  <span>athlète olympique</span>
                </figcaption>
              </figure>
              <figure className="ap-quote">
                <div className="ap-quote-mark" aria-hidden="true">
                  “
                </div>
                <blockquote>
                  <p>
                    Un grand merci à Valentin Diamantini pour son excellent accompagnement dans mes
                    préparations sportives, aussi bien en trail qu'en course sur route. Ses conseils
                    m'ont permis d'optimiser mon alimentation, aussi bien sur les courtes que sur les
                    longues distances, tout en travaillant sur la gestion de mon poids. Un
                    professionnel passionné, à l'écoute, disponible et toujours de bon conseil. Un
                    suivi personnalisé et de qualité que je recommande les yeux fermés !
                  </p>
                </blockquote>
                <figcaption>
                  <strong>Benjamin P.</strong>
                  <span>trail et course sur route, ex champion d'Europe de kick boxing</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="ap-light" aria-labelledby="references">
          <div className="ap-wrap ap-ref-grid">
            <div className="ap-ref">
              <h2 id="references" className="ap-title">
                Interventions, presse et <span className="ap-red">références</span>
              </h2>
              <p className="ap-lead" style={{ margin: "1rem 0 1.2rem" }}>
                Des structures et des organisateurs citent Valentin DIAMANTINI sur leurs pages
                publiques.
              </p>
              <a href="https://www.creps-nancy.fr/creps.equipe" target="_blank" rel="noopener noreferrer">
                <span>
                  <strong>CREPS de Nancy</strong>
                  <span>Les Équipes du CREPS de Nancy</span>
                </span>
                <i aria-hidden="true">↗</i>
              </a>
              <a href="https://olympiquedeboxeannecy.com/pages/team-paramed" target="_blank" rel="noopener noreferrer">
                <span>
                  <strong>Olympique de Boxe Annecy</strong>
                  <span>Équipe paramédicale</span>
                </span>
                <i aria-hidden="true">↗</i>
              </a>
              <a
                href="https://large.athle.fr/2026/10/22/colloque-antidopage-novembre-2026/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong>Ligue d'Athlétisme de la Région Grand Est</strong>
                  <span>Colloque antidopage de novembre 2026</span>
                </span>
                <i aria-hidden="true">↗</i>
              </a>
              <a
                href="https://www.linkedin.com/posts/katy-grignon-b230271b8_formation-antidopage-ligue-ugcPost-7525987056028909568-QnAe/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong>Katy Grignon</strong>
                  <span>Formation d'escorte antidopage. « Valentin DIAMANTINI Nutritionniste ».</span>
                </span>
                <i aria-hidden="true">↗</i>
              </a>
              <a
                href="https://www.linkedin.com/posts/thyssenkruppprestafrance-qvct-bienaeetreautravail-share-7475188573839937537-qPZJ/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong>thyssenkrupp Presta France</strong>
                  <span>
                    Intervention en entreprise sur la nutrition, l'activité physique et le bien-être.
                  </span>
                </span>
                <i aria-hidden="true">↗</i>
              </a>
            </div>
            <figure className="ap-photo">
              <img
                src="/a-propos/intervention.webp"
                alt="Illustration d'une prise de parole. Visuel de thème."
                width={701}
                height={561}
              />
            </figure>
          </div>
        </section>

        <section className="ap-clinical" aria-labelledby="clinique">
          <figure className="ap-photo">
            <img
              src="/a-propos/cabinet.webp"
              alt="Illustration d'un bureau. Visuel de thème, ce n'est pas le cabinet."
              width={701}
              height={561}
            />
          </figure>
          <div className="ap-clinical-copy">
            <h2 id="clinique" className="ap-title">
              Mon parcours <span className="ap-red">clinique complet</span>
            </h2>
            <div className="ap-rule" aria-hidden="true" />
            <p>
              StrongDiet est mon activité dédiée à la nutrition du sport. En parallèle, sous
              Diamantini Nutrition, j'accompagne à Metz des patients en perte de poids, en surpoids et
              obésité, et pour des troubles digestifs, avec une expérience hospitalière en nutrition
              clinique. C'est la même personne, le même diplôme de diététicien et le même numéro RPPS
              10007715815. Parcours hospitalier et diététique généraliste complet sur{" "}
              <a
                href="https://diamantini-nutrition.fr/valentin-diamantini/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}
              >
                diamantini-nutrition.fr/valentin-diamantini/
              </a>
              .
            </p>
          </div>
        </section>

        <section className="ap-light" aria-labelledby="faq">
          <div className="ap-wrap">
            <h2 id="faq" className="ap-title ap-center">
              Questions <span className="ap-red">fréquentes</span>
            </h2>
            <div className="ap-faq" style={{ marginTop: "2rem" }}>
              {faq.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <Sign />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="ap-cta" aria-labelledby="rdv">
          <div className="ap-wrap ap-cta-inner">
            <h2 id="rdv" className="ap-title">
              Prendre <span className="ap-red">rendez-vous</span>
            </h2>
            <div className="ap-rule" aria-hidden="true" />
            <div className="ap-actions">
              <a className="ap-btn ap-btn-gold" href={booking} target="_blank" rel="noopener noreferrer">
                Réserver ma consultation <span aria-hidden="true">→</span>
              </a>
              <a className="ap-btn ap-btn-line" href="/preparation-a2p/">
                Découvrir la préparation A2P <span aria-hidden="true">→</span>
              </a>
            </div>
            <a className="ap-ask" href="/contact/">
              Une question avant de réserver ? <span className="ap-red" aria-hidden="true">→</span>
            </a>
            <p className="ap-sign">
              <span>
                Rédigé par <strong>Valentin DIAMANTINI</strong>, diététicien-nutritionniste du sport,
                RPPS 10007715815
              </span>
              <time dateTime={updated}>Mis à jour le 28 décembre 2026</time>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Sign() {
  return (
    <span className="ap-plus" aria-hidden="true">
      <span className="ap-plus-shut">+</span>
      <span className="ap-plus-open">−</span>
    </span>
  );
}

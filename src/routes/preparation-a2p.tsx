import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "@/styles/preparation-a2p.css";

export const Route = createFileRoute("/preparation-a2p")({
  head: () => ({
    meta: [
      { title: "Préparation nutritionnelle A2P | STRONGDIET" },
      {
        name: "description",
        content:
          "Un plan nutritionnel sur mesure pour performer : analyse, objectifs, compétition et récupération. Préparation A2P par Valentin DIAMANTINI, nutritionniste du sport à Metz.",
      },
      { property: "og:title", content: "Préparation nutritionnelle A2P | STRONGDIET" },
      {
        property: "og:description",
        content:
          "Un plan nutritionnel sur mesure pour performer : analyse, objectifs, compétition et récupération. Préparation A2P par Valentin DIAMANTINI, nutritionniste du sport à Metz.",
      },
      { property: "og:url", content: "https://www.strongdiet-nutrition.com/preparation-a2p/" },
      { name: "twitter:title", content: "Préparation nutritionnelle A2P | STRONGDIET" },
      {
        name: "twitter:description",
        content:
          "Un plan nutritionnel sur mesure pour performer : analyse, objectifs, compétition et récupération. Préparation A2P par Valentin DIAMANTINI, nutritionniste du sport à Metz.",
      },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Préparation nutritionnelle A2P",
          serviceType: "Préparation nutritionnelle",
          url: "https://www.strongdiet-nutrition.com/preparation-a2p/",
          provider: { "@id": "https://www.strongdiet-nutrition.com/#strongdiet" },
        },
      },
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
              name: "Préparation nutritionnelle A2P",
              item: "https://www.strongdiet-nutrition.com/preparation-a2p/",
            },
          ],
        },
      },
    ],
    links: [{ rel: "canonical", href: "https://www.strongdiet-nutrition.com/preparation-a2p/" }],
  }),
  component: PreparationPage,
});

const field =
  "mt-2 w-full rounded-md border border-white/35 bg-transparent px-3 py-3 text-base text-fg outline-none placeholder:text-white/35 focus-visible:border-[#e10600]";

function deroulerVers(id: string) {
  const cible = document.getElementById(id);
  if (!cible) return;
  const marge = 88;
  const arrivee = cible.getBoundingClientRect().top + window.scrollY - marge;
  const depart = window.scrollY;
  const distance = arrivee - depart;
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduit || Math.abs(distance) < 8) {
    window.scrollTo(0, arrivee);
    return;
  }
  const duree = Math.min(1600, Math.max(900, Math.abs(distance) * 0.28));
  const debut = performance.now();
  const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
  const pas = (now: number) => {
    const p = Math.min(1, (now - debut) / duree);
    window.scrollTo(0, depart + distance * ease(p));
    if (p < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}

export function PreparationPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nom = String(data.get("nom") ?? "").trim();
    const prenom = String(data.get("prenom") ?? "").trim();
    const discipline = String(data.get("discipline") ?? "").trim();
    const niveau = String(data.get("niveau") ?? "").trim();
    const objectifs = String(data.get("objectifs") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const consent = (form.elements.namedItem("consent") as HTMLInputElement | null)?.checked;

    if (!nom) {
      setStatus("error");
      setError("Indique ton nom.");
      return;
    }
    if (!prenom) {
      setStatus("error");
      setError("Indique ton prénom.");
      return;
    }
    if (!discipline) {
      setStatus("error");
      setError("Indique ta discipline sportive.");
      return;
    }
    if (!niveau) {
      setStatus("error");
      setError("Choisis ton niveau : Professionnel ou Amateur.");
      return;
    }
    if (!objectifs) {
      setStatus("error");
      setError("Décris tes objectifs.");
      return;
    }
    if (!phone) {
      setStatus("error");
      setError("Indique ton numéro de téléphone.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setError("Indique une adresse mail valide.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setError("Coche la case pour accepter l’utilisation de tes données.");
      return;
    }

    data.set("nom", nom);
    data.set("prenom", prenom);
    data.set("discipline", discipline);
    data.set("objectifs", objectifs);
    data.set("phone", phone);
    data.set("email", email);
    data.set("name", `${prenom} ${nom}`);
    data.delete("newsletter");
    data.set(
      "newsletter",
      (form.elements.namedItem("newsletter") as HTMLInputElement | null)?.checked ? "Oui" : "Non",
    );
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || json.success === false) {
        setStatus("error");
        setError("L’envoi n’a pas abouti. Réessaie dans un instant.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("L’envoi n’a pas abouti. Vérifie ta connexion et réessaie.");
    }
  }

  return (
    <div className="min-h-dvh bg-white text-black">
      <SiteHeader />
      <main>
        <article className="sd-a2p" lang="fr">
          {/* 01_A2P_Accroche.png */}
          <header className="accroche">
            <div className="accroche-texte">
              <h1>
                PRÉPARATION NUTRITIONNELLE <span className="rouge">A2P</span>
              </h1>
              <p className="slogan">
                <strong>La nutrition du haut niveau, accessible à tous.</strong>
              </p>
              <p className="baseline">Pour que tes performances soient à la hauteur de ton engagement.</p>
              <p style={{ marginTop: "0.85rem", fontSize: "1rem" }}>
                <a href="/a-propos/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  Qui t'accompagne
                </a>
              </p>
            </div>
            <div className="accroche-visuel">
              <img src="/trophee-strongdiet.png" alt="Médaille StrongDiet" />
            </div>
          </header>

          <div className="cta-chevauche">
            <a
              href="#formulaire-a2p"
              onClick={(event) => {
                const form = document.getElementById("formulaire-a2p");
                if (!form) return;
                event.preventDefault();
                deroulerVers("formulaire-a2p");
              }}
            >
              Je commence mon accompagnement
            </a>
          </div>

          {/* 02_A2P_Promesse.png */}
          <section className="promesse">
            <h2 className="filet">
              <span className="ligne">
                Un plan nutritionnel <span className="rouge">sur mesure</span>,{" "}
              </span>
              <span className="ligne">
                conçu pour <span className="rouge">performer</span>.
              </span>
            </h2>
            <p>
              Chaque sportif a ses ambitions, ses exigences et ses propres capacités d’adaptation. La
              préparation nutritionnelle A2P intègre toute la précision et l’exigence du haut niveau
              dans une programmation entièrement personnalisée. De tes premiers entraînements
              jusqu’à tes échéances les plus importantes,{" "}
              <strong>chaque phase de ta préparation est anticipée, planifiée et ajustée</strong> pour
              exploiter pleinement ton potentiel physique et inscrire ta progression dans la durée.
            </p>
            <span className="filet-promesse" aria-hidden="true" />
            <ul className="piliers-a2p">
              <li>
                <span className="num">1</span>
                Programmation
                <br />
                méthodique
              </li>
              <li>
                <span className="num">2</span>
                Accompagnement
                <br />
                renforcé
              </li>
              <li className="or">
                <span className="num">3</span>
                Sécurisation des
                <br />
                performances
              </li>
            </ul>
          </section>

          {/* 03_A2P_Programmation.png */}
          <section className="processus">
            <h2 className="filet">
              Comment se construit ta <span className="rouge">préparation nutritionnelle</span>
              &nbsp;?
            </h2>
            <section className="phase programmation">
              <h3>
                <span className="numero">01.</span>
                <span className="intitule">Programmation méthodique</span>
              </h3>
              <div className="centre">
                <p className="phrase filet">
                  <strong>Tes ambitions définissent la direction. Ta stratégie détermine comment y parvenir.</strong>
                </p>
                <p>
                  Atteindre un objectif commence par une vision précise de ce que tu souhaites accomplir.
                  Ensemble, nous identifions tes aspirations à court, moyen et long terme pour construire
                  une préparation nutritionnelle cohérente avec tes ambitions sportives.
                </p>
              </div>

              {/* 04_A2P_Quatre_etapes.png */}
              <div className="etapes">
                <section>
                  <h4>
                    <span className="numero">01.</span> Premier contact
                  </h4>
                  <p>
                    Renseigne le formulaire en bas de page pour me permettre de découvrir ta discipline,
                    ton profil et tes premiers objectifs en tête.
                  </p>
                </section>
                <section>
                  <h4>
                    <span className="numero">02.</span> Définissons tes ambitions
                  </h4>
                  <p>
                    Lors d’un premier échange téléphonique ou en visioconférence, nous approfondissons
                    ton projet sportif, tes contraintes et tes perspectives de progression. Tu reçois
                    ensuite un récapitulatif afin de valider ensemble les objectifs de ta préparation.
                  </p>
                </section>
                <section>
                  <h4>
                    <span className="numero">03.</span> Validation du programme
                  </h4>
                  <p>
                    À partir de nos échanges, je te propose une préparation nutritionnelle entièrement
                    personnalisée, accompagnée d’un devis détaillant les étapes et les moyens nécessaires
                    à la réalisation de tes objectifs.
                  </p>
                </section>
                <section>
                  <h4>
                    <span className="numero">04.</span> Planification de ta progression
                  </h4>
                  <p>
                    Une fois ton devis validé, ta préparation est programmée avec précision. Consultations,
                    phases de travail, objectifs intermédiaires et échéances sportives s’organisent autour
                    d’une stratégie commune.
                  </p>
                </section>
              </div>
              <p className="conclusion">
                <strong>
                  Dès le départ, tu sais où tu vas, comment y parvenir et à quel moment chaque étape doit
                  être franchie.
                </strong>
              </p>
            </section>

            {/* 05_A2P_Accompagnement.png */}
            <section className="phase accompagnement">
              <h3>
                <span className="numero">02.</span>
                <span className="intitule">Accompagnement renforcé</span>
              </h3>
              <p className="phrase filet">
                <strong>Ta préparation évolue. Ta stratégie nutritionnelle aussi.</strong>
              </p>
              <div className="colonnes">
                <div>
                  <p>
                    Une augmentation de ta charge d’entraînement, une récupération insuffisante, une
                    évolution inattendue de ton poids ou une contrainte professionnelle peuvent modifier
                    les conditions de ta progression.
                  </p>
                  <p>C’est précisément dans ces situations que l’accompagnement prend toute sa valeur.</p>
                  <p>
                    En complément des consultations programmées, tu bénéficies d’un{" "}
                    <strong>suivi continu et réactif</strong>, avec la possibilité d’échanger directement
                    avec moi par WhatsApp, par message écrit, vocal ou, lorsque la situation le
                    nécessite, par téléphone.
                  </p>
                  <p>
                    Chaque difficulté rencontrée est analysée pour identifier une solution adaptée à ton
                    fonctionnement et à tes contraintes. Chaque ajustement est ensuite évalué pour en
                    mesurer l’efficacité et affiner progressivement ta stratégie.
                  </p>
                </div>
                <div>
                  <p className="principe">
                    <strong>Le principe est simple.</strong>
                  </p>
                  <p className="citation">
                    <strong>
                      Apporter des solutions et <span className="rouge">toujours avancer.</span>
                    </strong>
                  </p>
                  <p>
                    Adapter ce qui doit l’être, renforcer ce qui fonctionne et anticiper ce qui pourrait
                    freiner ta progression.
                  </p>
                  <div className="picto-row">
                    <img className="suivi-picto" src="/whatsapp.png" alt="WhatsApp" />
                    <img className="suivi-picto" src="/picto-visio.png" alt="Visioconférence" />
                    <img className="suivi-picto" src="/picto-message.png" alt="Message" />
                    <img className="suivi-picto" src="/picto-vocal.png" alt="Message vocal" />
                  </div>
                </div>
              </div>
            </section>

            {/* 06_A2P_Securisation.png */}
            <section className="phase securisation">
              <h3>
                <span className="numero">03.</span>
                <span className="intitule">Sécurisation des performances</span>
              </h3>
              <p className="phrase filet">
                <strong>Le jour où chaque détail compte, tu sais déjà ce qui fonctionne pour toi.</strong>
              </p>
              <p className="scenarios">
                Tout au long de ton accompagnement, tes stratégies nutritionnelles sont élaborées,
                expérimentées et affinées en conditions réelles. Nous anticipons les différents
                scénarios propres à ta discipline pour que tu disposes de solutions précises, y
                compris lorsque les conditions évoluent.
              </p>

              {/* 07_A2P_Acquis.png */}
              <div className="acquis">
                <p className="phrase filet">
                  À l’issue de ta préparation, tu disposes de bien plus qu’un plan nutritionnel.
                </p>
                <div className="colonnes">
                  <ul role="list">
                    <li>Une stratégie nutritionnelle entièrement individualisée.</li>
                    <li>Des protocoles spécifiques éprouvés à l’entraînement.</li>
                    <li>Des solutions adaptées aux imprévus de ta pratique sportive.</li>
                    <li>Une compréhension approfondie de ton propre fonctionnement.</li>
                    <li>Les connaissances nécessaires pour adapter ta nutrition en autonomie.</li>
                  </ul>
                  <div>
                    <p className="citation">
                      <strong>
                        Ce que tu construis aujourd’hui pour une échéance devient{" "}
                        <span className="rouge">un acquis pour toutes les suivantes.</span>
                      </strong>
                    </p>
                    <p>C’est toute la valeur de la préparation nutritionnelle A2P.</p>
                  </div>
                </div>
              </div>
            </section>
          </section>

          {/* 08_A2P_Contact.png */}
          <section className="contact" id="contact-a2p">
            <div>
              <h2 className="filet">
                Jusqu’où veux-tu <span className="rouge">aller&nbsp;?</span>
              </h2>
              <p className="intention">
                Tes ambitions méritent une préparation à la hauteur de tes exigences.
              </p>
              <p>
                Parle-moi de ton projet sportif, de tes objectifs et de ce que tu souhaites accomplir.
                Construisons ensemble la stratégie nutritionnelle qui te permettra de les atteindre.
              </p>
              <span className="filet-contact" aria-hidden="true" />
              <img className="logo-contact" src="/logo-a2p.png" alt="StrongDiet" />
            </div>
            <div className="a2p-form" id="formulaire-a2p">
              <div className="rounded-2xl border border-white/25 p-4 sm:p-7">
                {status === "sent" ? (
                  <p className="py-16 text-center font-display text-2xl font-semibold leading-snug" role="status">
                    Merci, tu as fait le bon choix. Tu seras recontacté(e) sous 48h pour ta
                    Préparation Nutritionnelle A2P
                  </p>
                ) : (
                  <form className="flex flex-col gap-5" noValidate onSubmit={onSubmit}>
                    <input type="hidden" name="access_key" value="9f9e8e62-43be-456b-9b5e-5e0c6242c9c3" />
                    <input type="hidden" name="subject" value="Demande Préparation A2P - StrongDiet" />
                    <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

                    <div className="flex items-center gap-3 border-b border-white/20 pb-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#e10600]">
                        <svg viewBox="0 0 24 24" className="size-6 text-white" aria-hidden="true">
                          <path d="M7 8h10v2a5 5 0 0 1-10 0V8Z" fill="none" stroke="currentColor" strokeWidth="1.7" />
                          <path d="M7 9H5.2A2.2 2.2 0 0 0 7 13.2M17 9h1.8A2.2 2.2 0 0 1 17 13.2M12 15v2.2M9 20h6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                        </svg>
                      </span>
                      <p className="font-display text-sm font-bold uppercase tracking-tight sm:text-lg">
                        Préparation nutritionnelle A2P
                      </p>
                    </div>

                    <label className="block">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.12em]">
                        Nom <span className="text-[#e10600]">*</span>
                      </span>
                      <input name="nom" autoComplete="family-name" placeholder="Entre ton nom" className={field} />
                    </label>

                    <label className="block">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.12em]">
                        Prénom <span className="text-[#e10600]">*</span>
                      </span>
                      <input name="prenom" autoComplete="given-name" placeholder="Entre ton prénom" className={field} />
                    </label>

                    <label className="block">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.12em]">
                        Discipline sportive pratiquée <span className="text-[#e10600]">*</span>
                      </span>
                      <input name="discipline" placeholder="Ex. : Haltérophilie, CrossFit, Bodybuilding, Course, Autre..." className={field} />
                    </label>

                    <fieldset>
                      <legend className="font-display text-xs font-bold uppercase tracking-[0.12em]">
                        Niveau <span className="text-[#e10600]">*</span>
                      </legend>
                      <p className="mt-1 text-sm text-white/55">Sélectionne ton niveau</p>
                      <div className="mt-2 grid grid-cols-2 rounded-md border border-white/35">
                        <label className="flex items-center gap-3 border-r border-white/25 px-4 py-3">
                          <input type="radio" name="niveau" value="Professionnel" className="size-4 accent-[#e10600]" />
                          Professionnel
                        </label>
                        <label className="flex items-center gap-3 px-4 py-3">
                          <input type="radio" name="niveau" value="Amateur" className="size-4 accent-[#e10600]" />
                          Amateur
                        </label>
                      </div>
                    </fieldset>

                    <label className="block">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.12em]">
                        Objectifs <span className="text-[#e10600]">*</span>
                      </span>
                      <p className="mt-1 text-sm text-white/55">
                        Décris tes objectifs nutritionnels, tes contraintes, tes habitudes alimentaires, etc.
                      </p>
                      <textarea
                        name="objectifs"
                        rows={5}
                        placeholder="Décris tes objectifs nutritionnels, tes contraintes, tes habitudes alimentaires, etc."
                        className={`${field} min-h-32 resize-y`}
                      />
                    </label>

                    <label className="block">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.12em]">
                        Numéro de téléphone <span className="text-[#e10600]">*</span>
                      </span>
                      <input name="phone" type="tel" autoComplete="tel" placeholder="Ex. : 06 12 34 56 78" className={field} />
                    </label>

                    <label className="block">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.12em]">
                        Adresse mail <span className="text-[#e10600]">*</span>
                      </span>
                      <input name="email" type="email" autoComplete="email" placeholder="Ex. : ton.email@exemple.fr" className={field} />
                    </label>

                    <div>
                      <label className="flex items-start gap-3">
                        <input type="checkbox" name="consent" value="oui" className="mt-0.5 size-5 shrink-0 accent-[#e10600]" />
                        <span className="text-sm leading-snug sm:text-base">
                          J'accepte que mes données soient utilisées pour être{" "}
                          <span className="text-[#e10600]">recontacté(e)</span>
                        </span>
                      </label>
                      <p className="mt-2 pl-8 text-sm text-white/80">
                        En savoir plus sur notre{" "}
                        <Link to="/confidentialite/" className="text-[#e10600] underline underline-offset-2">
                          politique de confidentialité
                        </Link>
                        .
                      </p>
                    </div>

                    <div>
                      <label className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          name="newsletter"
                          value="Oui"
                          className="mt-0.5 size-5 shrink-0 accent-[#e10600]"
                        />
                        <span className="text-sm leading-snug sm:text-base">
                          Je souhaite recevoir la newsletter StrongDiet (conseils nutrition du sport,
                          actualités et contenus exclusifs). Désinscription possible à tout moment.
                        </span>
                      </label>
                    </div>

                    {error ? (
                      <p className="text-sm font-semibold text-[#ffb4b0]" role="alert">
                        {error}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="flex h-14 items-center justify-center gap-2 rounded-md bg-[#e10600] text-sm font-bold uppercase tracking-[0.12em] text-white hover:opacity-90 disabled:opacity-60"
                    >
                      <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                        <rect x="5" y="11" width="14" height="9" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                      {status === "sending" ? "Envoi…" : "Envoyer ma demande"}
                    </button>
                  </form>
                )}
              </div>
              <p className="mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 text-center text-xs text-white/70 sm:text-sm">
                <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-[#e10600]" aria-hidden="true">
                  <path d="M12 3.2 19 6v6.2c0 4.2-2.8 7.2-7 8.6-4.2-1.4-7-4.4-7-8.6V6l7-2.8Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                <span>Tes données sont sécurisées et utilisées uniquement dans le cadre de ta demande.</span>
              </p>
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
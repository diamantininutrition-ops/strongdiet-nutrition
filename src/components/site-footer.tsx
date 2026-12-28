import { cn } from "@/lib/utils";
import { site } from "@/lib/site-content";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/preparation-a2p/", label: "Préparation nutritionnelle A2P" },
  { href: "/contact/", label: "Contact" },
  { href: "/mentions-legales/", label: "Mentions légales" },
  { href: "/confidentialite/", label: "Politique de confidentialité" },
];

export function SiteFooter({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const dark = tone === "ink";
  const linkClass = dark ? "text-fg" : "text-ink-fg";
  return (
    <footer
      className={cn(
        "border-t",
        dark ? "border-hairline bg-ink text-muted" : "border-hairline-dark bg-paper text-muted",
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-sm sm:px-8">
        <div className="flex flex-col gap-1">
          <p>StrongDiet, Valentin DIAMANTINI, diététicien-nutritionniste du sport</p>
          <p>5 rue Xavier Roussel, 57050 Metz</p>
          <p>
            Téléphone{" "}
            <a href="tel:+33782593110" className={linkClass}>
              07 82 59 31 10
            </a>
          </p>
          <p>
            E-mail{" "}
            <a href="mailto:diamantini.nutrition@gmail.com" className={linkClass}>
              diamantini.nutrition@gmail.com
            </a>
          </p>
          <p>RPPS 10007715815</p>
        </div>
        <nav className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2">
          <a
            href="/a-propos/"
            className="inline-flex h-11 items-center justify-center rounded-pill bg-gold px-6 text-sm font-bold text-ink"
          >
            À propos
          </a>
          {links.map((item) => (
            <a key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </a>
          ))}
          <a
            href={site.doctolibProfile}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Prendre rendez-vous
          </a>
        </nav>
      </div>
    </footer>
  );
}
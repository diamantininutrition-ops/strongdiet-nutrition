import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { d as cn, n as SiteHeader, r as SiteFooter } from "./router-XtS2PCBJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CrBKneas.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex items-center justify-center gap-2 font-medium tracking-tight disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2", {
	variants: {
		variant: {
			forest: "bg-forest text-fg hover:bg-forest-hover focus-visible:outline-gold",
			gold: "bg-gold text-ink hover:opacity-90 focus-visible:outline-gold",
			outline: "border border-hairline bg-transparent text-fg hover:bg-fg/5 focus-visible:outline-fg",
			ghost: "text-fg hover:opacity-70 focus-visible:outline-fg",
			ink: "bg-ink text-fg hover:opacity-90 focus-visible:outline-ink"
		},
		size: {
			md: "h-11 min-w-11 rounded-pill px-6 text-sm",
			lg: "h-12 min-w-12 rounded-pill px-7 text-base",
			xl: "h-14 min-w-14 rounded-pill px-8 text-lg"
		}
	},
	defaultVariants: {
		variant: "forest",
		size: "md"
	}
});
function Button({ className, variant, size, href, ...props }) {
	const classes = cn(buttonVariants({
		variant,
		size
	}), className);
	if (href) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		className: classes,
		target: "_blank",
		rel: "noopener noreferrer",
		children: props.children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: classes,
		...props
	});
}
function Input({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("h-11 w-full rounded-md border border-hairline-dark bg-snow px-4 text-base text-ink-fg", "placeholder:text-muted", "outline-none", "focus-visible:border-forest focus-visible:shadow-[0_0_0_3px_rgb(0_107_63_/_0.18)]", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("block text-sm font-medium text-ink-fg", className),
		...props
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("min-h-36 w-full rounded-lg border border-hairline-dark bg-snow px-4 py-3 text-base text-ink-fg", "placeholder:text-muted", "outline-none", "focus-visible:border-forest focus-visible:shadow-[0_0_0_3px_rgb(0_107_63_/_0.18)]", className),
		...props
	});
}
function ContactPage() {
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [error, setError] = (0, import_react.useState)("");
	async function onSubmit(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const data = new FormData(form);
		const name = String(data.get("name") ?? "").trim();
		const email = String(data.get("email") ?? "").trim();
		const message = String(data.get("message") ?? "").trim();
		if (!name) {
			setStatus("error");
			setError("Indique ton nom.");
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			setStatus("error");
			setError("Indique une adresse email valide.");
			return;
		}
		if (!message) {
			setStatus("error");
			setError("Écris ton message.");
			return;
		}
		data.set("name", name);
		data.set("email", email);
		data.set("message", message);
		data.delete("newsletter");
		data.set("newsletter", form.elements.namedItem("newsletter")?.checked ? "Oui" : "Non");
		setStatus("sending");
		setError("");
		try {
			const res = await fetch("https://api.web3forms.com/submit", {
				method: "POST",
				body: data
			});
			const json = await res.json();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-paper text-ink-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xs font-medium uppercase tracking-wide text-muted",
						children: "Contact"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-display text-4xl font-semibold tracking-tight text-ink-fg sm:text-5xl",
						children: "Parlons de ta saison."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/a-propos/",
							className: "font-medium underline underline-offset-4",
							children: "Qui t'accompagne"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-6 font-display text-xl font-semibold tracking-tight text-ink-fg sm:text-2xl",
						children: "Coordonnées du cabinet à Metz"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-col gap-1 text-base leading-relaxed text-ink-fg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Valentin DIAMANTINI, StrongDiet" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Adresse : 5 rue Xavier Roussel, 57050 Metz" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Téléphone :",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "tel:+33782593110",
									className: "underline underline-offset-4",
									children: "07 82 59 31 10"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"E-mail :",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "mailto:diamantini.nutrition@gmail.com",
									className: "underline underline-offset-4",
									children: "diamantini.nutrition@gmail.com"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Consultations au cabinet à Metz" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini/booking/motives?specialityId=414&placeId=practice-170936&motiveCategoryIds%5B%5D=468601&pid=practice-170936",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "underline underline-offset-4",
								children: "Prendre rendez-vous sur Doctolib"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/preparation-a2p/",
								className: "underline underline-offset-4",
								children: "Préparation nutritionnelle A2P"
							}) })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-base leading-relaxed text-muted",
						children: "Un échange, sans formulaire interminable. Dis qui tu es et ce que tu vises."
					}),
					status === "sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-12 border-t border-hairline-dark pt-8 text-base text-ink-fg",
						role: "status",
						children: "Merci, je te réponds sous 48h."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-12 space-y-6",
						noValidate: true,
						onSubmit,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "hidden",
								name: "access_key",
								value: "9f9e8e62-43be-456b-9b5e-5e0c6242c9c3"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "hidden",
								name: "subject",
								value: "Contact général - StrongDiet"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								name: "botcheck",
								className: "hidden",
								tabIndex: -1,
								autoComplete: "off",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "name",
									children: "Nom"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "name",
									name: "name",
									required: true,
									autoComplete: "name"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									name: "email",
									type: "email",
									required: true,
									autoComplete: "email"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "message",
									children: "Message"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "message",
									name: "message",
									required: true
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-3 text-sm leading-snug text-ink-fg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									name: "newsletter",
									value: "Oui",
									className: "mt-0.5 size-4 shrink-0 accent-forest"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Je souhaite recevoir la newsletter StrongDiet (conseils nutrition du sport, actualités et contenus exclusifs). Désinscription possible à tout moment." })]
							}),
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-cendre",
								role: "alert",
								children: error
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								variant: "forest",
								size: "lg",
								disabled: status === "sending",
								children: status === "sending" ? "Envoi…" : "Envoyer"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, { tone: "paper" })
		]
	});
}
//#endregion
export { ContactPage as component };

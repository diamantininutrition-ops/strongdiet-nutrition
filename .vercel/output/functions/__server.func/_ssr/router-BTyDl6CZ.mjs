import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BTyDl6CZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error instanceof Error && error.message ? error.message : "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	let lastReported = "";
	const reportLocation = () => {
		const path = window.location.pathname || "/";
		const search = window.location.search;
		const hash = window.location.hash;
		const key = `${path}${search}${hash}`;
		if (key === lastReported) return;
		lastReported = key;
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path,
			search,
			hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	let historyDepth = 0;
	window.history.pushState = (data, unused, url) => {
		if (historyDepth > 0) return;
		historyDepth += 1;
		try {
			const next = data && typeof data === "object" ? {
				...data,
				[ROOT_STATE_KEY]: false
			} : data;
			originalPushState(next, unused, url);
			reportLocation();
		} finally {
			historyDepth -= 1;
		}
	};
	window.history.replaceState = (data, unused, url) => {
		if (historyDepth > 0) return;
		historyDepth += 1;
		try {
			const next = isAtHistoryRoot() ? {
				...data && typeof data === "object" ? data : {},
				[ROOT_STATE_KEY]: true
			} : data;
			originalReplaceState(next, unused, url);
			reportLocation();
		} finally {
			historyDepth -= 1;
		}
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				const next = path.startsWith("/") ? path : `/${path}`;
				if (next === `${window.location.pathname}${window.location.search}${window.location.hash}` || next === window.location.pathname) return;
				router.history.push(next);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-DVARlgWp.css";
var Route$6 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "theme-color",
				content: "#0A0A0A"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:locale",
				content: "fr_FR"
			},
			{
				property: "og:site_name",
				content: "STRONGDIET"
			},
			{
				property: "og:image",
				content: "https://www.strongdiet-nutrition.com/og.jpg"
			},
			{
				name: "twitter:image",
				content: "https://www.strongdiet-nutrition.com/og.jpg"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preload",
				href: "/fonts/inter-normal-400-latin.woff2",
				as: "font",
				type: "font/woff2",
				crossOrigin: "anonymous"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "fr",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var questions = [
	{
		q: "Quelle nutrition pour le sport ?",
		a: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"La ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sport"
				}),
				" consiste à adapter l’alimentation aux exigences de la pratique et aux objectifs du sportif. Il ne s’agit pas d’un régime standard ni d’un simple calcul de calories. Une",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sportif"
				}),
				" efficace repose sur l’analyse de son fonctionnement, de sa discipline, de sa charge d’entraînement et de sa récupération."
			] }),
			"Chez StrongDiet, la nutrition du sport est construite comme une stratégie. Elle tient compte de la digestion, de l’hydratation, de l’énergie disponible et de la composition corporelle. L’objectif est d’optimiser la performance durablement, sans protocoles génériques ni approches identiques pour tous.",
			"Chaque sportif a des besoins différents. La nutrition du sportif doit donc s’ajuster à son profil, à ses contraintes et à ses échéances. C’est cette individualisation qui permet de transformer l’alimentation en outil de progression réel."
		]
	},
	{
		q: "Quels sont les besoins nutritionnels du sportif ?",
		a: [
			"Les besoins nutritionnels du sportif varient selon sa discipline, son volume d’entraînement, sa composition corporelle et ses objectifs. Ils ne se limitent pas aux calories ou aux macronutriments. Une nutrition du sport adaptée doit couvrir l’énergie disponible, les protéines, les glucides, les lipides, l’hydratation et les minéraux, tout en tenant compte de la digestion et de la récupération.",
			"La nutrition du sportif efficace s’ajuste à la charge réelle, aux échéances et au fonctionnement individuel. Ce qui convient à un sportif de force ne correspond pas forcément à un pratiquant de sports de combat ou d’efforts hybrides. Les besoins évoluent aussi avec la progression, les compétitions et les phases de récupération.",
			"Chez StrongDiet, ces besoins sont analysés pour construire une stratégie nutritionnelle personnalisée, et non un protocole standard. L’objectif est de soutenir la performance durablement, en évitant les approches génériques qui ignorent les contraintes propres à chaque sportif."
		]
	},
	{
		q: "Quelle est la meilleure nutrition sportive ?",
		a: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Il n’existe pas de ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "meilleure nutrition sportive"
				}),
				" ",
				"universelle. Ce qui fonctionne pour un sportif peut limiter un autre. La",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sport"
				}),
				" la plus efficace est celle qui s’adapte au fonctionnement réel de la personne, à sa discipline, à sa charge d’entraînement et à ses objectifs."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Une ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sportif"
				}),
				" performante ne repose pas sur un modèle unique de calories ou de macros. Elle prend en compte le profil de l'athlète et sa réponse à l'effort. Sont pris en compte l’hydratation, la récupération, l’énergie disponible et la composition corporelle. Elle évolue avec la progression et les échéances, au lieu de rester figée."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Chez StrongDiet, la meilleure nutrition sportive est celle qui se construit comme une",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "stratégie individualisée"
				}),
				". Elle permet d’optimiser la performance durablement, sans protocoles génériques ni approches identiques pour tous les sportifs. La précision vient de l’analyse, pas d’un plan standard."
			] })
		]
	},
	{
		q: "Comment adapter sa nutrition à sa discipline sportive ?",
		a: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Adapter sa nutrition à sa ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "discipline sportive"
				}),
				" ",
				"commence par analyser les exigences spécifiques de la pratique : force, puissance, endurance, catégorie de poids ou efforts hybrides. La",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sport"
				}),
				" ne peut pas être la même pour un powerlifter, un combattant ou un pratiquant de CrossFit, et pourtant, beaucoup de \"méthodes miracles\" sont proposées sans s'adapter. Et pourquoi ces méthodes ne fonctionnent pas ? Chaque discipline impose des contraintes différentes sur l’énergie, la récupération, la réponse à la nutrition et la composition corporelle."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"La ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sportif"
				}),
				" s’ajuste ensuite au volume d’entraînement, aux échéances et au fonctionnement individuel. Les glucides, les protéines, l’hydratation et le timing des apports doivent correspondre à la réalité des séances, pas à un modèle général. L’objectif est de soutenir la performance sans créer de déséquilibres."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Chez StrongDiet, cette adaptation se construit comme une",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "stratégie personnalisée"
				}),
				". Elle évolue avec la progression et les contraintes du sportif, pour que l’alimentation serve réellement les exigences de sa discipline."
			] })
		]
	},
	{
		q: "Faut-il un plan alimentaire pour progresser en sport ?",
		a: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Un ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "plan alimentaire"
				}),
				" peut aider à structurer les apports, mais il ne suffit pas à lui seul pour progresser. La",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sport"
				}),
				" devient réellement efficace lorsqu’elle s’inscrit dans une stratégie adaptée au fonctionnement du sportif, à sa discipline et à ses objectifs. Un plan figé ignore souvent l’évolution de la charge, de la récupération et des contraintes individuelles."
			] }),
			"Le plan alimentaire en nutrition du sport doit pouvoir s’ajuster. Les retours du sportif, ou sportive, ses sensations, les performances, le poids et la récupération sont des pivots à cette adaptation.",
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Chez StrongDiet, le plan alimentaire n’est que la traduction concrète d’une",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "stratégie nutritionnelle"
				}),
				" qui s'est affinée au fil de l'accompagnement. Il sert de support, pas de solution unique. Cette approche permet d’optimiser la performance durablement, en adaptant l’alimentation au fur et à mesure de la progression."
			] })
		]
	},
	{
		q: "Comment optimiser sa nutrition pour la performance sportive ?",
		a: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Optimiser sa nutrition pour la ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "performance sportive"
				}),
				" ",
				"repose sur une adaptation précise aux charges, à la récupération et aux échéances. Au haut niveau, les athlètes ajustent leurs apports, leur hydratation et leurs protocoles selon les réponses de leur organisme et les résultats observés. La",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sport"
				}),
				" ne se résume pas à un volume de calories ou de protéines. Elle vise à soutenir l’énergie disponible, la composition corporelle et la capacité à enchaîner les efforts."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"La ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "nutrition du sportif"
				}),
				" gagne en efficacité lorsqu’elle est construite à partir du fonctionnement réel, et non d’un modèle standard. Cette précision stratégique fait la différence lorsque chaque détail compte."
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				"Chez StrongDiet, cette approche se traduit par deux formats. La",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "consultation individuelle"
				}),
				" permet de traiter un objectif précis et de poser des consignes personnalisées. La",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "font-bold text-fg",
					children: "Préparation nutritionnelle A2P®"
				}),
				" construit un suivi planifié et renforcé, avec des protocoles adaptés au projet sportif, que le sportif conserve après l’accompagnement."
			] })
		]
	},
	{
		q: "Pourquoi consulter un diététicien du sport à Metz plutôt qu'un coach en nutrition ?",
		a: ["En France, le titre de diététicien-nutritionniste est une profession de santé réglementée, encadrée par un diplôme d'État et un numéro RPPS (Valentin Diamantini : RPPS 10007715815). Contrairement à un coach en nutrition non diplômé d'État, un diététicien du sport maîtrise la physiologie de l'effort, les contraintes cliniques et l'adaptation précise de ton alimentation selon ta discipline, ta charge d'entraînement et tes objectifs."]
	}
];
function BlockClose() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"data-block": "10",
		className: "bg-ink px-5 py-16 text-fg sm:px-8 sm:py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center font-display text-5xl font-bold tracking-tight sm:text-7xl",
					children: "FAQ"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 border-t border-white/20",
					children: questions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "group border-b border-white/20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
							className: "flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left marker:content-none [&::-webkit-details-marker]:hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-semibold sm:text-2xl",
									children: item.q
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 text-2xl font-light text-mustard group-open:hidden",
									"aria-hidden": "true",
									children: "+"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden shrink-0 text-2xl font-light text-mustard group-open:inline",
									"aria-hidden": "true",
									children: "−"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-col gap-4 pb-6",
							children: item.a.map((paragraph, paragraphIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base leading-relaxed text-white/80",
								children: paragraph
							}, paragraphIndex))
						})]
					}, item.q))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 flex justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/a-propos/",
						className: "inline-flex h-14 items-center justify-center rounded-pill bg-gold px-8 text-base font-bold text-ink",
						children: "À propos"
					})
				})
			]
		})
	});
}
function plain(node) {
	if (node == null || typeof node === "boolean") return "";
	if (typeof node === "string" || typeof node === "number") return String(node);
	if (Array.isArray(node)) return node.map(plain).join("");
	if (typeof node === "object" && "props" in node) return plain(node.props.children);
	return "";
}
function faqEntries() {
	return questions.map((item) => ({
		question: item.q,
		answer: item.a.map((paragraph) => plain(paragraph).replace(/\s+/g, " ").trim()).join("\n\n")
	}));
}
var $$splitComponentImporter$4 = () => import("./routes-YZxGVrWc.mjs");
var title$2 = "Diététicien-nutritionniste du sport à Metz | StrongDiet";
var description$2 = "Diététicien-nutritionniste du sport à Metz (Moselle, Grand Est). Consultations individuelles et préparation nutritionnelle A2P. Valentin DIAMANTINI.";
var Route$5 = createFileRoute("/")({
	head: () => ({
		links: [{
			rel: "canonical",
			href: "https://www.strongdiet-nutrition.com/"
		}],
		meta: [
			{ title: title$2 },
			{
				name: "description",
				content: description$2
			},
			{
				property: "og:title",
				content: title$2
			},
			{
				property: "og:description",
				content: description$2
			},
			{
				property: "og:url",
				content: "https://www.strongdiet-nutrition.com/"
			},
			{
				name: "twitter:title",
				content: title$2
			},
			{
				name: "twitter:description",
				content: description$2
			},
			{ "script:ld+json": {
				"@context": "https://schema.org",
				"@graph": [
					{
						"@type": ["ProfessionalService", "MedicalBusiness"],
						"@id": "https://www.strongdiet-nutrition.com/#strongdiet",
						name: "StrongDiet",
						url: "https://www.strongdiet-nutrition.com/",
						description: "Accompagnement en nutrition du sport par Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz, au cabinet.",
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
							addressCountry: "FR"
						},
						geo: {
							"@type": "GeoCoordinates",
							latitude: 49.131063,
							longitude: 6.140436
						},
						areaServed: [
							{
								"@type": "City",
								name: "Metz"
							},
							{
								"@type": "AdministrativeArea",
								name: "Moselle"
							},
							{
								"@type": "AdministrativeArea",
								name: "Grand Est"
							},
							{
								"@type": "Country",
								name: "France"
							}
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
							"Compléments alimentaires"
						],
						hasOfferCatalog: {
							"@type": "OfferCatalog",
							name: "Accompagnements StrongDiet",
							itemListElement: [{
								"@type": "Offer",
								name: "Consultation individuelle en nutrition du sport",
								price: "75",
								priceCurrency: "EUR"
							}, {
								"@type": "Offer",
								name: "Préparation nutritionnelle A2P",
								description: "Sur devis"
							}]
						},
						founder: { "@id": "https://www.strongdiet-nutrition.com/#valentin" },
						sameAs: ["https://www.instagram.com/strongdiet_nutrition/"]
					},
					{
						"@type": "Person",
						"@id": "https://www.strongdiet-nutrition.com/#valentin",
						name: "Valentin DIAMANTINI",
						jobTitle: "Diététicien nutritionniste du sport",
						identifier: {
							"@type": "PropertyValue",
							propertyID: "RPPS",
							value: "10007715815"
						},
						hasCredential: [{
							"@type": "EducationalOccupationalCredential",
							name: "DUT Génie biologique option diététique",
							recognizedBy: {
								"@type": "CollegeOrUniversity",
								name: "IUT Nancy-Brabois"
							}
						}, {
							"@type": "EducationalOccupationalCredential",
							name: "DIU européen de nutrition clinique et métabolisme"
						}],
						affiliation: {
							"@type": "Organization",
							name: "CREPS de Lorraine"
						},
						worksFor: { "@id": "https://www.strongdiet-nutrition.com/#strongdiet" },
						sameAs: [
							"https://diamantini-nutrition.fr/valentin-diamantini/",
							"https://www.linkedin.com/in/valentin-diamantini/",
							"https://www.doctolib.fr/dieteticien/metz/valentin-diamantini",
							"https://www.madietenligne.fr/annuaire/valentin-diamantini"
						]
					},
					{
						"@type": "WebSite",
						"@id": "https://www.strongdiet-nutrition.com/#website",
						url: "https://www.strongdiet-nutrition.com/",
						name: "StrongDiet",
						inLanguage: "fr-FR",
						publisher: { "@id": "https://www.strongdiet-nutrition.com/#strongdiet" }
					}
				]
			} },
			{ "script:ld+json": {
				"@context": "https://schema.org",
				"@type": "FAQPage",
				"@id": "https://www.strongdiet-nutrition.com/#faq",
				mainEntity: faqEntries().map((item) => ({
					"@type": "Question",
					name: item.question,
					acceptedAnswer: {
						"@type": "Answer",
						text: item.answer
					}
				}))
			} }
		]
	}),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var faq = [
	{
		q: "Qui est Valentin DIAMANTINI ?",
		a: "Valentin DIAMANTINI est diététicien-nutritionniste du sport à Metz. StrongDiet est son activité dédiée à la nutrition du sport, au cabinet, 5 rue Xavier Roussel, 57050 Metz. Diététicien diplômé d'État, RPPS 10007715815."
	},
	{
		q: "Quels sont les diplômes de Valentin Diamantini ?",
		a: "DUT Génie biologique, option Diététique, IUT Nancy-Brabois ; DIU européen de nutrition clinique et métabolisme, Université Paris-Descartes ; Diplôme interuniversitaire Nutrition et activités physiques et sportives (DIU NAPS), Université de Reims Champagne-Ardenne."
	},
	{
		q: "Avec quelles structures sportives travaille Valentin Diamantini ?",
		a: "Il intervient auprès du CREPS de Nancy, où il est diététicien-nutritionniste du sport référent, notamment auprès du rugby et des sports collectifs, ainsi que du Grand INSEP, du Pôle France Aviron, du Pôle France Boxe, du Pôle France Tir à l'arc, du Pôle Espoir Judo et de l'Olympique de Boxe Annecy, et accompagne des athlètes olympiques."
	},
	{
		q: "Quelle est la différence entre StrongDiet et Diamantini Nutrition ?",
		a: "StrongDiet est l'activité de Valentin DIAMANTINI dédiée à la nutrition du sport. Diamantini Nutrition est son cabinet de diététique généraliste à Metz, pour la perte de poids, le surpoids, l'obésité et les troubles digestifs."
	},
	{
		q: "Combien de sportifs Valentin Diamantini a-t-il accompagnés ?",
		a: "Plus de 500 sportifs accompagnés, avec 8 ans d'expérience, des sportifs amateurs aux athlètes olympiques et de haut niveau."
	}
];
var $$splitComponentImporter$3 = () => import("./a-propos-DZ_p1cA7.mjs");
var title$1 = "À propos de Valentin DIAMANTINI, diététicien du sport | STRONGDIET";
var description$1 = "Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz : CREPS de Nancy, Grand INSEP, pôles France, athlètes olympiques, diplômes et RPPS.";
var canonical = "https://www.strongdiet-nutrition.com/a-propos/";
var graph = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "ProfilePage",
			"@id": "https://www.strongdiet-nutrition.com/a-propos/#profilepage",
			url: canonical,
			name: "À propos de Valentin DIAMANTINI, diététicien-nutritionniste du sport | STRONGDIET",
			description: "Parcours de Valentin DIAMANTINI en nutrition du sport et du haut niveau : CREPS de Nancy, Grand INSEP, Pôle France Aviron, Pôle France Boxe, Pôle France Tir à l'arc, Pôle Espoir Judo, Olympique de Boxe Annecy, rugby et sports collectifs.",
			inLanguage: "fr-FR",
			isPartOf: { "@id": "https://www.strongdiet-nutrition.com/#website" },
			about: { "@id": "https://www.strongdiet-nutrition.com/#valentin" },
			mainEntity: { "@id": "https://www.strongdiet-nutrition.com/#valentin" },
			primaryImageOfPage: { "@id": "https://www.strongdiet-nutrition.com/a-propos/#portrait" },
			breadcrumb: { "@id": "https://www.strongdiet-nutrition.com/a-propos/#breadcrumb" },
			dateCreated: "2026-12-28T15:00:00+01:00",
			dateModified: "2026-12-28T15:00:00+01:00"
		},
		{
			"@type": "Person",
			"@id": "https://www.strongdiet-nutrition.com/#valentin",
			name: "Valentin DIAMANTINI",
			jobTitle: "Diététicien nutritionniste du sport",
			description: "Valentin DIAMANTINI est diététicien-nutritionniste du sport à Metz (StrongDiet). Il accompagne des sportifs amateurs, des compétiteurs et des athlètes de haut niveau, dont des athlètes olympiques, et intervient auprès de structures de haut niveau : CREPS de Nancy (diététicien-nutritionniste du sport référent, rugby et sports collectifs), Grand INSEP, Pôle France Aviron, Pôle France Boxe, Pôle France Tir à l'arc, Pôle Espoir Judo et Olympique de Boxe Annecy. Plus de 500 sportifs accompagnés. Il travaille avec des encadrants du haut niveau : Aziz Kassar (SERF Grand Est, rugby), Gilles Topandé-Makombo (entraîneur national et Team Manager, Pôle France Relève FFTA, Nancy), Maxime Guilhem et Maxime Goisset (Pôle France Relève et Espoir aviron, zone Nord-Est) et Eddy Riva (conseiller « Optimisation de la performance » à la Maison Régionale de la Performance, CREPS de Nancy). Son parcours clinique complet (perte de poids, surpoids, obésité, troubles digestifs) est présenté sur Diamantini Nutrition.",
			url: canonical,
			image: { "@id": "https://www.strongdiet-nutrition.com/a-propos/#portrait" },
			identifier: {
				"@type": "PropertyValue",
				propertyID: "RPPS",
				value: "10007715815"
			},
			hasCredential: [{
				"@type": "EducationalOccupationalCredential",
				name: "DUT Génie biologique option diététique",
				recognizedBy: {
					"@type": "CollegeOrUniversity",
					name: "IUT Nancy-Brabois"
				}
			}, {
				"@type": "EducationalOccupationalCredential",
				name: "DIU européen de nutrition clinique et métabolisme",
				recognizedBy: {
					"@type": "CollegeOrUniversity",
					name: "Université Paris-Descartes"
				}
			}],
			affiliation: [
				{
					"@type": "Organization",
					name: "CREPS de Lorraine",
					alternateName: "CREPS de Nancy",
					url: "https://www.creps-nancy.fr/creps.equipe"
				},
				{
					"@type": "SportsOrganization",
					name: "Pôle France Aviron"
				},
				{
					"@type": "SportsOrganization",
					name: "Pôle France Boxe"
				},
				{
					"@type": "SportsOrganization",
					name: "Pôle France Tir à l'arc"
				},
				{
					"@type": "SportsOrganization",
					name: "Pôle Espoir Judo"
				},
				{
					"@type": "SportsOrganization",
					name: "Olympique de Boxe Annecy",
					url: "https://olympiquedeboxeannecy.com/"
				}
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
				"Protéines végétales et performance"
			],
			worksFor: { "@id": "https://www.strongdiet-nutrition.com/#strongdiet" },
			subjectOf: {
				"@type": "WebPage",
				name: "COLLOQUE ANTIDOPAGE - NOVEMBRE 2026 - LARGE - Ligue d’Athlétisme Région Grand-Est",
				url: "https://large.athle.fr/2026/10/22/colloque-antidopage-novembre-2026/"
			},
			sameAs: [
				"https://diamantini-nutrition.fr/valentin-diamantini/",
				"https://www.linkedin.com/in/valentin-diamantini/",
				"https://www.doctolib.fr/dieteticien/metz/valentin-diamantini",
				"https://www.madietenligne.fr/annuaire/valentin-diamantini"
			]
		},
		{
			"@type": "ImageObject",
			"@id": "https://www.strongdiet-nutrition.com/a-propos/#portrait",
			url: "https://www.strongdiet-nutrition.com/portrait.webp",
			contentUrl: "https://www.strongdiet-nutrition.com/portrait.webp",
			width: 768,
			height: 1152,
			caption: "Valentin Diamantini, diététicien-nutritionniste du sport"
		},
		{
			"@type": ["ProfessionalService", "MedicalBusiness"],
			"@id": "https://www.strongdiet-nutrition.com/#strongdiet",
			name: "StrongDiet",
			url: "https://www.strongdiet-nutrition.com/",
			founder: { "@id": "https://www.strongdiet-nutrition.com/#valentin" },
			sameAs: ["https://www.instagram.com/strongdiet_nutrition/"]
		},
		{
			"@type": "BreadcrumbList",
			"@id": "https://www.strongdiet-nutrition.com/a-propos/#breadcrumb",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Accueil",
				item: "https://www.strongdiet-nutrition.com/"
			}, {
				"@type": "ListItem",
				position: 2,
				name: "À propos",
				item: canonical
			}]
		},
		{
			"@type": "FAQPage",
			"@id": "https://www.strongdiet-nutrition.com/a-propos/#faq",
			mainEntity: faq.map((item) => ({
				"@type": "Question",
				name: item.q,
				acceptedAnswer: {
					"@type": "Answer",
					text: item.a
				}
			}))
		}
	]
};
var Route$4 = createFileRoute("/a-propos")({
	head: () => ({
		links: [{
			rel: "canonical",
			href: canonical
		}],
		meta: [
			{ title: title$1 },
			{
				name: "description",
				content: description$1
			},
			{
				name: "robots",
				content: "index, follow"
			},
			{
				property: "og:title",
				content: title$1
			},
			{
				property: "og:description",
				content: description$1
			},
			{
				property: "og:url",
				content: canonical
			},
			{
				name: "twitter:title",
				content: title$1
			},
			{
				name: "twitter:description",
				content: description$1
			},
			{ "script:ld+json": graph }
		]
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./confidentialite-C5nR40pR.mjs");
var Route$3 = createFileRoute("/confidentialite")({
	head: () => ({
		meta: [
			{ title: "Politique de confidentialité | STRONGDIET" },
			{
				name: "description",
				content: "Comment STRONGDIET collecte, utilise et protège vos données personnelles transmises via les formulaires du site."
			},
			{
				property: "og:title",
				content: "Politique de confidentialité | STRONGDIET"
			},
			{
				property: "og:description",
				content: "Comment STRONGDIET collecte, utilise et protège vos données personnelles transmises via les formulaires du site."
			},
			{
				property: "og:url",
				content: "https://www.strongdiet-nutrition.com/confidentialite/"
			},
			{
				name: "twitter:title",
				content: "Politique de confidentialité | STRONGDIET"
			},
			{
				name: "twitter:description",
				content: "Comment STRONGDIET collecte, utilise et protège vos données personnelles transmises via les formulaires du site."
			},
			{ "script:ld+json": {
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Accueil",
					item: "https://www.strongdiet-nutrition.com/"
				}, {
					"@type": "ListItem",
					position: 2,
					name: "Politique de confidentialité",
					item: "https://www.strongdiet-nutrition.com/confidentialite/"
				}]
			} }
		],
		links: [{
			rel: "canonical",
			href: "https://www.strongdiet-nutrition.com/confidentialite/"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./contact-CkSwlRp3.mjs");
var Route$2 = createFileRoute("/contact")({
	head: () => ({
		meta: [
			{ title: "Contact | Nutritionniste du sport à Metz | STRONGDIET" },
			{
				name: "description",
				content: "Parlons de ta saison. Contacte Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz, pour un accompagnement nutritionnel des sportifs."
			},
			{
				property: "og:title",
				content: "Contact | Nutritionniste du sport à Metz | STRONGDIET"
			},
			{
				property: "og:description",
				content: "Parlons de ta saison. Contacte Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz, pour un accompagnement nutritionnel des sportifs."
			},
			{
				property: "og:url",
				content: "https://www.strongdiet-nutrition.com/contact/"
			},
			{
				name: "twitter:title",
				content: "Contact | Nutritionniste du sport à Metz | STRONGDIET"
			},
			{
				name: "twitter:description",
				content: "Parlons de ta saison. Contacte Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz, pour un accompagnement nutritionnel des sportifs."
			},
			{ "script:ld+json": {
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Accueil",
					item: "https://www.strongdiet-nutrition.com/"
				}, {
					"@type": "ListItem",
					position: 2,
					name: "Contact",
					item: "https://www.strongdiet-nutrition.com/contact/"
				}]
			} },
			{ "script:ld+json": {
				"@context": "https://schema.org",
				"@type": "ContactPage",
				url: "https://www.strongdiet-nutrition.com/contact/",
				mainEntity: {
					"@type": "ProfessionalService",
					"@id": "https://www.strongdiet-nutrition.com/#strongdiet",
					name: "StrongDiet",
					telephone: "+33782593110",
					email: "diamantini.nutrition@gmail.com",
					address: {
						"@type": "PostalAddress",
						streetAddress: "5 rue Xavier Roussel",
						postalCode: "57050",
						addressLocality: "Metz",
						addressCountry: "FR"
					}
				}
			} }
		],
		links: [{
			rel: "canonical",
			href: "https://www.strongdiet-nutrition.com/contact/"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./mentions-legales-VktUIRLu.mjs");
var title = "Mentions légales | STRONGDIET";
var description = "Mentions légales de StrongDiet, site édité par Valentin DIAMANTINI, diététicien-nutritionniste du sport à Metz.";
var Route$1 = createFileRoute("/mentions-legales")({
	head: () => ({
		meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				name: "robots",
				content: "noindex, follow"
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:url",
				content: "https://www.strongdiet-nutrition.com/mentions-legales/"
			},
			{
				name: "twitter:title",
				content: title
			},
			{
				name: "twitter:description",
				content: description
			},
			{ "script:ld+json": {
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Accueil",
					item: "https://www.strongdiet-nutrition.com/"
				}, {
					"@type": "ListItem",
					position: 2,
					name: "Mentions légales",
					item: "https://www.strongdiet-nutrition.com/mentions-legales/"
				}]
			} }
		],
		links: [{
			rel: "canonical",
			href: "https://www.strongdiet-nutrition.com/mentions-legales/"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var site = {
	name: "Strong Diet",
	title: "Strong Diet : Nutrition du sport",
	description: "Une approche nutritionnelle conçue pour la haute performance, auprès de combattants professionnels, d’athlètes olympiques et de sportifs de haut niveau.",
	bookingUrl: "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini/booking/motives?specialityId=414&placeId=practice-170936&motiveCategoryIds%5B%5D=468601&pid=practice-170936",
	doctolibProfile: "https://www.doctolib.fr/dieteticien/metz/valentin-diamantini"
};
var block1 = {
	id: 1,
	kind: "hero",
	pretitle: "Diététicien-nutritionniste du sport à Metz",
	line1: "Construis ta stratégie.",
	line2: "Atteins tes objectifs.",
	lede: "Une approche nutritionnelle conçue pour la haute performance et utilisée auprès de combattants professionnels, d’athlètes olympiques et de sportifs de haut niveau. Pensée pour mieux performer, récupérer plus vite et obtenir des résultats à la hauteur de l’engagement.",
	cta: "Commencer ma préparation nutritionnelle"
};
var block2 = {
	id: 2,
	items: [
		{
			label: "GESTION DU\nPOIDS",
			icon: "scale"
		},
		{
			label: "COMPÉTITION",
			icon: "trophy"
		},
		{
			label: "RÉCUPÉRATION",
			icon: "recovery"
		},
		{
			label: "COMPLÉMENTS\nALIMENTAIRES",
			icon: "pill"
		},
		{
			label: "OPTIMISATION\nDES PERFORMANCES",
			icon: "gauge"
		}
	]
};
var block3 = {
	id: 3,
	title: "COMMENCER MON ACCOMPAGNEMENT",
	lede: "Analyse individualisée - Stratégie sur mesure - Suivi réactif",
	proofs: [
		{
			kicker: "Nutrition du sportif",
			label: "Combat, endurance et sports de force"
		},
		{
			kicker: "+ de 500",
			label: "Sportifs accompagnés"
		},
		{
			kicker: "8 ans",
			label: "D’expérience"
		},
		{
			kicker: "Athlètes professionnels",
			label: "Olympiques et de haut niveau"
		}
	],
	intro: {
		lead: "Je suis Valentin Diamantini, diététicien-nutritionniste du sport.",
		paragraphs: [
			"Depuis plusieurs années, en diététicien du sport, j’accompagne des sportifs amateurs, compétiteurs et athlètes de haut niveau dans leur préparation nutritionnelle.",
			"J’ai accompagné plusieurs centaines de sportifs, dont des athlètes olympiques et professionnels, et travaille avec des structures de haut niveau comme le CREPS, l’INSEP et des pôles France en boxe, tir à l’arc et judo. Ces années de terrain ont forgé mon approche de diététicien du sport : une expertise technique et scientifique de la nutrition sportive, fondée sur l’analyse, la précision et l’individualisation des stratégies de performance.",
			"Mon objectif de diététicien du sport : mettre la rigueur, la précision et les exigences du haut niveau au service de chaque sportif déterminé à progresser."
		]
	}
};
var block4 = {
	id: 4,
	title: [
		{
			text: "Optimise tes performances",
			tone: "mustard"
		},
		{
			text: " au plus haut",
			tone: "fg"
		},
		{
			text: "niveau avec la ",
			tone: "fg",
			breakBefore: true
		},
		{
			text: "biostratégie fonctionnelle",
			tone: "lime"
		},
		{
			text: ".",
			tone: "fg"
		}
	],
	body: [
		{
			text: "La biostratégie fonctionnelle analyse le fonctionnement de ton corps pour ",
			bold: false
		},
		{
			text: "construire la stratégie nutritionnelle la plus adaptée à ton profil",
			bold: true
		},
		{
			text: ". Issue d’un ",
			bold: false
		},
		{
			text: "système utilisé auprès d’athlètes d’élite",
			bold: true
		},
		{
			text: ", elle transpose dans ton ",
			bold: false
		},
		{
			text: "accompagnement",
			bold: true
		},
		{
			text: " le degré de précision et d’ajustement exigé par le sport de haut niveau. Contrairement aux méthodes figées, elle évolue selon tes spécificités métaboliques, tes besoins nutritionnels et tes échéances sportives.",
			bold: false
		}
	]
};
var block5 = {
	id: 5,
	title: [
		{ text: "Pourquoi " },
		{
			text: "les meilleurs",
			bold: true
		},
		{ text: " construisent-ils " },
		{
			text: "leur propre ",
			bold: true
		},
		{
			text: "stratégie",
			bold: true,
			lime: true
		},
		{ text: " ?" }
	],
	body: [
		{ text: "Au départ, beaucoup de méthodes semblent fonctionner uniquement parce que le corps compense les limites : " },
		{
			text: "cet équilibre ",
			bold: true
		},
		{
			text: "ne dure pas",
			bold: true,
			ash: true
		},
		{ text: ". Puis, insidieusement, les résultats ne suivent plus : les performances stagnent, la récupération se dégrade et ton poids devient plus difficile à maîtriser. La plupart des méthodes restent basées sur des protocoles génériques" },
		{ text: ", peu adaptés aux exigences réelles de la performance." },
		{
			text: "Pour continuer à progresser, la nutrition doit se construire autrement.",
			breakBefore: true
		}
	],
	senseTitle: [
		{
			text: "C’est ici que la ",
			tone: "fg"
		},
		{
			text: "stratégie",
			tone: "lime"
		},
		{
			text: " prend tout son sens.",
			tone: "fg"
		}
	],
	kicker: [
		{
			text: "La biostratégie fonctionnelle est un ",
			gold: false
		},
		{
			text: "avantage stratégique",
			gold: true
		},
		{
			text: ".",
			gold: false
		}
	],
	senseLead: "Au plus haut niveau, les athlètes adaptent leurs apports avec précision.",
	senseBody: [
		{
			text: "Ils adaptent leur hydratation, leur nutrition et leurs protocoles selon les charges d’entraînement, leur récupération et leurs échéances. ",
			bold: false
		},
		{
			text: "Chaque décision s’appuie sur les réponses de l’organisme et les résultats observés",
			semibold: true
		},
		{
			text: " pour déterminer ce qui doit être conservé, affiné ou corrigé. Lorsque chaque détail compte, la différence ne se joue plus sur la discipline, elle se joue sur la ",
			bold: false
		},
		{
			text: "précision stratégique de la méthode",
			bold: true
		},
		{
			text: ".",
			bold: false
		}
	],
	senseClose: [
		{ text: "Ce sont " },
		{
			text: "les petits détails",
			bold: true
		},
		{ text: " qui font " },
		{
			text: "les ",
			bold: true
		},
		{
			text: "grands résultats",
			bold: true,
			lime: true
		},
		{ text: "." }
	]
};
var block7 = {
	id: 7,
	title: "Commençons ta stratégie nutritionnelle !",
	body: [[
		{
			text: "Tu stagnes",
			bold: true
		},
		{ text: " malgré tes efforts ? " },
		{
			text: "Tu veux améliorer tes performances",
			bold: true
		},
		{ text: " et " },
		{
			text: "tu en as assez des conseils contradictoires",
			bold: true
		},
		{ text: " qui ralentissent ta progression ?" }
	], [
		{
			text: "Débute dès maintenant ta ",
			bold: true
		},
		{
			text: "préparation nutritionnelle",
			bold: true,
			lime: true
		},
		{ text: " adaptée à tes besoins, à ton fonctionnement et aux exigences de ta discipline, pour performer et atteindre tes objectifs." }
	]],
	next: "Deux façons de commencer."
};
var links = [
	{
		href: "/",
		label: "Accueil"
	},
	{
		href: "/preparation-a2p/",
		label: "Préparation nutritionnelle A2P"
	},
	{
		href: "/contact/",
		label: "Contact"
	},
	{
		href: "/mentions-legales/",
		label: "Mentions légales"
	},
	{
		href: "/confidentialite/",
		label: "Politique de confidentialité"
	}
];
function SiteFooter({ tone = "ink" }) {
	const dark = tone === "ink";
	const linkClass = dark ? "text-fg" : "text-ink-fg";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: cn("border-t", dark ? "border-hairline bg-ink text-muted" : "border-hairline-dark bg-paper text-muted"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-sm sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "StrongDiet, Valentin DIAMANTINI, diététicien-nutritionniste du sport" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "5 rue Xavier Roussel, 57050 Metz" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Téléphone",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "tel:+33782593110",
							className: linkClass,
							children: "07 82 59 31 10"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"E-mail",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:diamantini.nutrition@gmail.com",
							className: linkClass,
							children: "diamantini.nutrition@gmail.com"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "RPPS 10007715815" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/a-propos/",
						className: "inline-flex h-11 items-center justify-center rounded-pill bg-gold px-6 text-sm font-bold text-ink",
						children: "À propos"
					}),
					links.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: item.href,
						className: linkClass,
						children: item.label
					}, item.href)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: site.doctolibProfile,
						target: "_blank",
						rel: "noopener noreferrer",
						className: linkClass,
						children: "Prendre rendez-vous"
					})
				]
			})]
		})
	});
}
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: "/logo-header.webp",
		alt: "",
		width: 116,
		height: 88,
		className: "h-8 w-auto shrink-0 sm:h-11"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "font-display text-[0.62rem] font-semibold leading-tight tracking-tight sm:text-sm md:text-base",
		children: "STRONGDIET - Nutrition du sportif"
	})] });
}
function SiteHeader() {
	const onHome = useRouterState({ select: (s) => s.location.pathname }) === "/";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white text-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:h-[4.5rem] sm:gap-4 sm:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "https://www.strongdiet-nutrition.com/",
				className: "flex min-w-0 items-center gap-2 sm:gap-3",
				onClick: (event) => {
					if (!onHome) return;
					event.preventDefault();
					window.scrollTo({
						top: 0,
						behavior: "smooth"
					});
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "ml-auto flex shrink-0 items-center gap-2 sm:gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/contact/",
					className: "text-xs font-medium text-ink sm:text-base",
					children: "Contact"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/#produits",
					className: "inline-flex h-9 items-center rounded-full bg-gold px-2.5 text-[0.65rem] font-semibold text-ink sm:h-11 sm:px-5 sm:text-sm",
					children: "Prendre rendez-vous"
				})]
			})]
		})
	});
}
var Route = createFileRoute("/preparation-a2p")({
	head: () => ({
		meta: [
			{ title: "Préparation nutritionnelle A2P | STRONGDIET" },
			{
				name: "description",
				content: "Un plan nutritionnel sur mesure pour performer : analyse, objectifs, compétition et récupération. Préparation A2P par Valentin DIAMANTINI, nutritionniste du sport à Metz."
			},
			{
				property: "og:title",
				content: "Préparation nutritionnelle A2P | STRONGDIET"
			},
			{
				property: "og:description",
				content: "Un plan nutritionnel sur mesure pour performer : analyse, objectifs, compétition et récupération. Préparation A2P par Valentin DIAMANTINI, nutritionniste du sport à Metz."
			},
			{
				property: "og:url",
				content: "https://www.strongdiet-nutrition.com/preparation-a2p/"
			},
			{
				name: "twitter:title",
				content: "Préparation nutritionnelle A2P | STRONGDIET"
			},
			{
				name: "twitter:description",
				content: "Un plan nutritionnel sur mesure pour performer : analyse, objectifs, compétition et récupération. Préparation A2P par Valentin DIAMANTINI, nutritionniste du sport à Metz."
			},
			{ "script:ld+json": {
				"@context": "https://schema.org",
				"@type": "Service",
				name: "Préparation nutritionnelle A2P",
				serviceType: "Préparation nutritionnelle",
				url: "https://www.strongdiet-nutrition.com/preparation-a2p/",
				provider: { "@id": "https://www.strongdiet-nutrition.com/#strongdiet" }
			} },
			{ "script:ld+json": {
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Accueil",
					item: "https://www.strongdiet-nutrition.com/"
				}, {
					"@type": "ListItem",
					position: 2,
					name: "Préparation nutritionnelle A2P",
					item: "https://www.strongdiet-nutrition.com/preparation-a2p/"
				}]
			} }
		],
		links: [{
			rel: "canonical",
			href: "https://www.strongdiet-nutrition.com/preparation-a2p/"
		}]
	}),
	component: PreparationPage
});
var field = "mt-2 w-full rounded-md border border-white/35 bg-transparent px-3 py-3 text-base text-fg outline-none placeholder:text-white/35 focus-visible:border-[#e10600]";
function deroulerVers(id) {
	const cible = document.getElementById(id);
	if (!cible) return;
	const arrivee = cible.getBoundingClientRect().top + window.scrollY - 88;
	const depart = window.scrollY;
	const distance = arrivee - depart;
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(distance) < 8) {
		window.scrollTo(0, arrivee);
		return;
	}
	const duree = Math.min(1600, Math.max(900, Math.abs(distance) * .28));
	const debut = performance.now();
	const ease = (t) => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
	const pas = (now) => {
		const p = Math.min(1, (now - debut) / duree);
		window.scrollTo(0, depart + distance * ease(p));
		if (p < 1) requestAnimationFrame(pas);
	};
	requestAnimationFrame(pas);
}
function PreparationPage() {
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [error, setError] = (0, import_react.useState)("");
	async function onSubmit(e) {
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
		const consent = form.elements.namedItem("consent")?.checked;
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
		className: "min-h-dvh bg-white text-black",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "sd-a2p",
				lang: "fr",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "accroche",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "accroche-texte",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: ["PRÉPARATION NUTRITIONNELLE ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rouge",
									children: "A2P"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "slogan",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "La nutrition du haut niveau, accessible à tous." })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "baseline",
									children: "Pour que tes performances soient à la hauteur de ton engagement."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									style: {
										marginTop: "0.85rem",
										fontSize: "1rem"
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "/a-propos/",
										style: {
											textDecoration: "underline",
											textUnderlineOffset: "3px"
										},
										children: "Qui t'accompagne"
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "accroche-visuel",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/trophee-strongdiet.png",
								alt: "Médaille StrongDiet"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "cta-chevauche",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#formulaire-a2p",
							onClick: (event) => {
								if (!document.getElementById("formulaire-a2p")) return;
								event.preventDefault();
								deroulerVers("formulaire-a2p");
							},
							children: "Je commence mon accompagnement"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "promesse",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "filet",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ligne",
									children: [
										"Un plan nutritionnel ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rouge",
											children: "sur mesure"
										}),
										",",
										" "
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ligne",
									children: [
										"conçu pour ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rouge",
											children: "performer"
										}),
										"."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Chaque sportif a ses ambitions, ses exigences et ses propres capacités d’adaptation. La préparation nutritionnelle A2P intègre toute la précision et l’exigence du haut niveau dans une programmation entièrement personnalisée. De tes premiers entraînements jusqu’à tes échéances les plus importantes,",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "chaque phase de ta préparation est anticipée, planifiée et ajustée" }),
								" pour exploiter pleinement ton potentiel physique et inscrire ta progression dans la durée."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "filet-promesse",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "piliers-a2p",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "num",
											children: "1"
										}),
										"Programmation",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"méthodique"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "num",
											children: "2"
										}),
										"Accompagnement",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"renforcé"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "or",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "num",
												children: "3"
											}),
											"Sécurisation des",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"performances"
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "processus",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "filet",
								children: [
									"Comment se construit ta ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rouge",
										children: "préparation nutritionnelle"
									}),
									"\xA0?"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "phase programmation",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "numero",
										children: "01."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "intitule",
										children: "Programmation méthodique"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "centre",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "phrase filet",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Tes ambitions définissent la direction. Ta stratégie détermine comment y parvenir." })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Atteindre un objectif commence par une vision précise de ce que tu souhaites accomplir. Ensemble, nous identifions tes aspirations à court, moyen et long terme pour construire une préparation nutritionnelle cohérente avec tes ambitions sportives." })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "etapes",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "numero",
												children: "01."
											}), " Premier contact"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Renseigne le formulaire en bas de page pour me permettre de découvrir ta discipline, ton profil et tes premiers objectifs en tête." })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "numero",
												children: "02."
											}), " Définissons tes ambitions"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Lors d’un premier échange téléphonique ou en visioconférence, nous approfondissons ton projet sportif, tes contraintes et tes perspectives de progression. Tu reçois ensuite un récapitulatif afin de valider ensemble les objectifs de ta préparation." })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "numero",
												children: "03."
											}), " Validation du programme"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "À partir de nos échanges, je te propose une préparation nutritionnelle entièrement personnalisée, accompagnée d’un devis détaillant les étapes et les moyens nécessaires à la réalisation de tes objectifs." })] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "numero",
												children: "04."
											}), " Planification de ta progression"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Une fois ton devis validé, ta préparation est programmée avec précision. Consultations, phases de travail, objectifs intermédiaires et échéances sportives s’organisent autour d’une stratégie commune." })] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "conclusion",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Dès le départ, tu sais où tu vas, comment y parvenir et à quel moment chaque étape doit être franchie." })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "phase accompagnement",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "numero",
										children: "02."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "intitule",
										children: "Accompagnement renforcé"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "phrase filet",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Ta préparation évolue. Ta stratégie nutritionnelle aussi." })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "colonnes",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Une augmentation de ta charge d’entraînement, une récupération insuffisante, une évolution inattendue de ton poids ou une contrainte professionnelle peuvent modifier les conditions de ta progression." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "C’est précisément dans ces situations que l’accompagnement prend toute sa valeur." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												"En complément des consultations programmées, tu bénéficies d’un",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "suivi continu et réactif" }),
												", avec la possibilité d’échanger directement avec moi par WhatsApp, par message écrit, vocal ou, lorsque la situation le nécessite, par téléphone."
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Chaque difficulté rencontrée est analysée pour identifier une solution adaptée à ton fonctionnement et à tes contraintes. Chaque ajustement est ensuite évalué pour en mesurer l’efficacité et affiner progressivement ta stratégie." })
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "principe",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Le principe est simple." })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "citation",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["Apporter des solutions et ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rouge",
													children: "toujours avancer."
												})] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Adapter ce qui doit l’être, renforcer ce qui fonctionne et anticiper ce qui pourrait freiner ta progression." }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "picto-row",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														className: "suivi-picto",
														src: "/whatsapp.png",
														alt: "WhatsApp"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														className: "suivi-picto",
														src: "/picto-visio.png",
														alt: "Visioconférence"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														className: "suivi-picto",
														src: "/picto-message.png",
														alt: "Message"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														className: "suivi-picto",
														src: "/picto-vocal.png",
														alt: "Message vocal"
													})
												]
											})
										] })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "phase securisation",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "numero",
										children: "03."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "intitule",
										children: "Sécurisation des performances"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "phrase filet",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Le jour où chaque détail compte, tu sais déjà ce qui fonctionne pour toi." })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "scenarios",
										children: "Tout au long de ton accompagnement, tes stratégies nutritionnelles sont élaborées, expérimentées et affinées en conditions réelles. Nous anticipons les différents scénarios propres à ta discipline pour que tu disposes de solutions précises, y compris lorsque les conditions évoluent."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "acquis",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "phrase filet",
											children: "À l’issue de ta préparation, tu disposes de bien plus qu’un plan nutritionnel."
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "colonnes",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												role: "list",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Une stratégie nutritionnelle entièrement individualisée." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Des protocoles spécifiques éprouvés à l’entraînement." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Des solutions adaptées aux imprévus de ta pratique sportive." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Une compréhension approfondie de ton propre fonctionnement." }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Les connaissances nécessaires pour adapter ta nutrition en autonomie." })
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "citation",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
													"Ce que tu construis aujourd’hui pour une échéance devient",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rouge",
														children: "un acquis pour toutes les suivantes."
													})
												] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "C’est toute la valeur de la préparation nutritionnelle A2P." })] })]
										})]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "contact",
						id: "contact-a2p",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "filet",
								children: ["Jusqu’où veux-tu ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rouge",
									children: "aller\xA0?"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "intention",
								children: "Tes ambitions méritent une préparation à la hauteur de tes exigences."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Parle-moi de ton projet sportif, de tes objectifs et de ce que tu souhaites accomplir. Construisons ensemble la stratégie nutritionnelle qui te permettra de les atteindre." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "filet-contact",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								className: "logo-contact",
								src: "/logo-a2p.png",
								alt: "StrongDiet"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "a2p-form",
							id: "formulaire-a2p",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl border border-white/25 p-4 sm:p-7",
								children: status === "sent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "py-16 text-center font-display text-2xl font-semibold leading-snug",
									role: "status",
									children: "Merci, tu as fait le bon choix. Tu seras recontacté(e) sous 48h pour ta Préparation Nutritionnelle A2P"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									className: "flex flex-col gap-5",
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
											value: "Demande Préparation A2P - StrongDiet"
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
											className: "flex items-center gap-3 border-b border-white/20 pb-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "grid size-11 shrink-0 place-items-center rounded-full bg-[#e10600]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
													viewBox: "0 0 24 24",
													className: "size-6 text-white",
													"aria-hidden": "true",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
														d: "M7 8h10v2a5 5 0 0 1-10 0V8Z",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "1.7"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
														d: "M7 9H5.2A2.2 2.2 0 0 0 7 13.2M17 9h1.8A2.2 2.2 0 0 1 17 13.2M12 15v2.2M9 20h6",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "1.7",
														strokeLinecap: "round"
													})]
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-display text-sm font-bold uppercase tracking-tight sm:text-lg",
												children: "Préparation nutritionnelle A2P"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-display text-xs font-bold uppercase tracking-[0.12em]",
												children: ["Nom ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#e10600]",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "nom",
												autoComplete: "family-name",
												placeholder: "Entre ton nom",
												className: field
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-display text-xs font-bold uppercase tracking-[0.12em]",
												children: ["Prénom ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#e10600]",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "prenom",
												autoComplete: "given-name",
												placeholder: "Entre ton prénom",
												className: field
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-display text-xs font-bold uppercase tracking-[0.12em]",
												children: ["Discipline sportive pratiquée ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#e10600]",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "discipline",
												placeholder: "Ex. : Haltérophilie, CrossFit, Bodybuilding, Course, Autre...",
												className: field
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
												className: "font-display text-xs font-bold uppercase tracking-[0.12em]",
												children: ["Niveau ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#e10600]",
													children: "*"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-sm text-white/55",
												children: "Sélectionne ton niveau"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2 grid grid-cols-2 rounded-md border border-white/35",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex items-center gap-3 border-r border-white/25 px-4 py-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "radio",
														name: "niveau",
														value: "Professionnel",
														className: "size-4 accent-[#e10600]"
													}), "Professionnel"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "flex items-center gap-3 px-4 py-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "radio",
														name: "niveau",
														value: "Amateur",
														className: "size-4 accent-[#e10600]"
													}), "Amateur"]
												})]
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-display text-xs font-bold uppercase tracking-[0.12em]",
													children: ["Objectifs ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[#e10600]",
														children: "*"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-sm text-white/55",
													children: "Décris tes objectifs nutritionnels, tes contraintes, tes habitudes alimentaires, etc."
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													name: "objectifs",
													rows: 5,
													placeholder: "Décris tes objectifs nutritionnels, tes contraintes, tes habitudes alimentaires, etc.",
													className: `${field} min-h-32 resize-y`
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-display text-xs font-bold uppercase tracking-[0.12em]",
												children: ["Numéro de téléphone ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#e10600]",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "phone",
												type: "tel",
												autoComplete: "tel",
												placeholder: "Ex. : 06 12 34 56 78",
												className: field
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-display text-xs font-bold uppercase tracking-[0.12em]",
												children: ["Adresse mail ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#e10600]",
													children: "*"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "email",
												type: "email",
												autoComplete: "email",
												placeholder: "Ex. : ton.email@exemple.fr",
												className: field
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												name: "consent",
												value: "oui",
												className: "mt-0.5 size-5 shrink-0 accent-[#e10600]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-sm leading-snug sm:text-base",
												children: [
													"J'accepte que mes données soient utilisées pour être",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[#e10600]",
														children: "recontacté(e)"
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 pl-8 text-sm text-white/80",
											children: [
												"En savoir plus sur notre",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/confidentialite/",
													className: "text-[#e10600] underline underline-offset-2",
													children: "politique de confidentialité"
												}),
												"."
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-start gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												name: "newsletter",
												value: "Oui",
												className: "mt-0.5 size-5 shrink-0 accent-[#e10600]"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm leading-snug sm:text-base",
												children: "Je souhaite recevoir la newsletter StrongDiet (conseils nutrition du sport, actualités et contenus exclusifs). Désinscription possible à tout moment."
											})]
										}) }),
										error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-semibold text-[#ffb4b0]",
											role: "alert",
											children: error
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											disabled: status === "sending",
											className: "flex h-14 items-center justify-center gap-2 rounded-md bg-[#e10600] text-sm font-bold uppercase tracking-[0.12em] text-white hover:opacity-90 disabled:opacity-60",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												viewBox: "0 0 24 24",
												className: "size-4",
												"aria-hidden": "true",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
													x: "5",
													y: "11",
													width: "14",
													height: "9",
													rx: "1.5",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "1.8"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
													d: "M8 11V8a4 4 0 0 1 8 0v3",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "1.8"
												})]
											}), status === "sending" ? "Envoi…" : "Envoyer ma demande"]
										})
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mx-auto mt-6 flex max-w-xl items-start justify-center gap-2 text-center text-xs text-white/70 sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 24 24",
									className: "mt-0.5 size-5 shrink-0 text-[#e10600]",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M12 3.2 19 6v6.2c0 4.2-2.8 7.2-7 8.6-4.2-1.4-7-4.4-7-8.6V6l7-2.8Z",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.6"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tes données sont sécurisées et utilisées uniquement dans le cadre de ta demande." })]
							})]
						})]
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
var rootRouteChildren = {
	IndexRoute: Route$5.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$6
	}),
	AProposRoute: Route$4.update({
		id: "/a-propos",
		path: "/a-propos",
		getParentRoute: () => Route$6
	}),
	ConfidentialiteRoute: Route$3.update({
		id: "/confidentialite",
		path: "/confidentialite",
		getParentRoute: () => Route$6
	}),
	ContactRoute: Route$2.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$6
	}),
	MentionsLegalesRoute: Route$1.update({
		id: "/mentions-legales",
		path: "/mentions-legales",
		getParentRoute: () => Route$6
	}),
	PreparationA2pRoute: Route.update({
		id: "/preparation-a2p",
		path: "/preparation-a2p",
		getParentRoute: () => Route$6
	})
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		trailingSlash: "always",
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { block2 as a, block5 as c, cn as d, faq as f, block1 as i, block7 as l, SiteHeader as n, block3 as o, BlockClose as p, SiteFooter as r, block4 as s, router_exports as t, site as u };

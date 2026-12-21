import { C as SectionTitle, D as site, M as require_dist, O as ArrowRight, S as Reveal, _ as Button, b as PhotoCard, g as Banner, j as require_jsx_runtime, k as createLucideIcon, v as Hero } from "../entry-server.js";
import { t as UsersRound } from "./users-round-Df3SKzeJ.js";
import { t as photos } from "./media-BC9w05WM.js";
// node_modules/lucide-react/dist/esm/icons/network.mjs
var __iconData$1 = {
	name: "network",
	size: 24,
	node: [
		["rect", {
			x: "16",
			y: "16",
			width: "6",
			height: "6",
			rx: "1",
			key: "4q2zg0"
		}],
		["rect", {
			x: "2",
			y: "16",
			width: "6",
			height: "6",
			rx: "1",
			key: "8cvhb9"
		}],
		["rect", {
			x: "9",
			y: "2",
			width: "6",
			height: "6",
			rx: "1",
			key: "1egb70"
		}],
		["path", {
			d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3",
			key: "1jsf9p"
		}],
		["path", {
			d: "M12 12V8",
			key: "2874zd"
		}]
	]
};
__iconData$1.node;
var Network = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/sprout.mjs
var __iconData = {
	name: "sprout",
	size: 24,
	node: [
		["path", {
			d: "M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3",
			key: "139s4v"
		}],
		["path", {
			d: "M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4",
			key: "1dlkgp"
		}],
		["path", {
			d: "M5 21h14",
			key: "11awu3"
		}]
	]
};
__iconData.node;
var Sprout = createLucideIcon(__iconData);
// src/pages/Home.tsx
var import_dist = require_dist();
var import_jsx_runtime = require_jsx_runtime();
var ecosystem = [
	{
		title: "DaKa Technologies Limited",
		description: "The independent technology engine behind our platforms.",
		icon: Network
	},
	{
		title: "DaKa Fursa",
		description: "A customer-facing way to catch opportunities.",
		icon: UsersRound
	},
	{
		title: "Future DaKa Entities",
		description: "New ventures as the DaKa ecosystem grows.",
		icon: Sprout
	}
];
var pathways = [
	{
		title: "Trade and supply",
		description: "Explore connections across procurement, suppliers and regional markets.",
		image: photos.trade
	},
	{
		title: "Financial opportunity",
		description: "Discover financing pathways for purchases, supply and project delivery.",
		image: photos.warehouse
	},
	{
		title: "People and careers",
		description: "Find opportunities to grow your experience and help others move forward.",
		image: photos.collaboration
	}
];
var nextSteps = [
	{
		number: "01",
		title: "Explore",
		description: "See how the DaKa ecosystem connects people, businesses and institutions."
	},
	{
		number: "02",
		title: "Find your path",
		description: "Visit the Financial Hub, learn about our work or browse current careers."
	},
	{
		number: "03",
		title: "Start a conversation",
		description: "Tell us what you are looking for and where you want to go next."
	}
];
function Home() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsxs(Hero, {
			title: /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				"DaKa Fursa.",
				/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("em", { children: [
					"Catch",
					/* @__PURE__ */ import_jsx_runtime.jsx("br", { className: "home-break" }),
					" Opportunities."
				] })
			] }),
			description: site.description,
			image: photos.home,
			variant: "home",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				to: "/about",
				icon: "right",
				children: "Explore DaKa World"
			}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				to: "/financial-hub",
				variant: "outline",
				children: "Discover Financial Hub"
			})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "section container",
			id: "opportunities",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(Reveal, { children: /* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, {
				title: "The DaKa ecosystem",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "One master brand connects DaKa World, DaKa Technologies, DaKa Fursa and future DaKa entities to create more opportunities together." })
			}) }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "home-ecosystem-grid",
				children: ecosystem.map(({ title, description, icon: Icon }, index) => /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
					delay: index * .18,
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(import_dist.Link, {
						className: "home-ecosystem-card",
						to: "/about#our-ecosystem",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "home-ecosystem-icon",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
									size: 34,
									strokeWidth: 1.7,
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: title }),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: description }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "home-ecosystem-action",
								children: "Learn more"
							})
						]
					})
				}, title))
			})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "section section--mint",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "container",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, {
					title: "Where opportunity takes shape",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Explore a few of the ways DaKa brings people and possibilities together." })
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid-three",
					children: pathways.map((pathway, index) => /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
						delay: index * .18,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(PhotoCard, { ...pathway })
					}, pathway.title))
				})]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "section container",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, {
					title: "Your next step starts here",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Get to know the ecosystem, choose what matters to you, and connect with us." })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "home-steps",
					children: nextSteps.map((step, index) => /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
						className: "home-step",
						delay: index * .18,
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "home-step__number",
								children: step.number
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: step.title }),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: step.description })
						]
					}, step.number))
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					to: "/contact",
					variant: "quiet",
					icon: "right",
					children: "Get in touch"
				})
			]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "section section--compact container",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(Reveal, { children: /* @__PURE__ */ import_jsx_runtime.jsx(Banner, {
				title: /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					"Connecting ambition",
					/* @__PURE__ */ import_jsx_runtime.jsx("br", { className: "desktop-only" }),
					" with ",
					/* @__PURE__ */ import_jsx_runtime.jsx("em", { children: "opportunity." })
				] }),
				image: photos.trade,
				actions: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					to: "/financial-hub",
					icon: "right",
					children: "Discover Financial Hub"
				}),
				children: "Explore financing options, bond opportunities and connections to capital through DaKa Financial Hub."
			}) }), /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
				className: "partnership-strip",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Build your career with DaKa." }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Explore open roles and find where your skills can make an impact." })] }), /* @__PURE__ */ import_jsx_runtime.jsxs(import_dist.Link, {
					className: "text-link",
					to: "/careers#current-opportunities",
					children: ["Explore Careers ", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
						size: 19,
						"aria-hidden": "true"
					})]
				})]
			})]
		})
	] });
}
export { Home as default };

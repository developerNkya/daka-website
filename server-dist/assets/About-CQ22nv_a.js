import { A as observeIntersection, C as SectionTitle, N as require_react, P as __toESM, S as Reveal, _ as Button, g as Banner, j as require_jsx_runtime, k as createLucideIcon, v as Hero, w as enquiryLink, y as Photo } from "../entry-server.js";
import { t as Search } from "./search-DKNJyZUu.js";
import { t as photos } from "./media-BC9w05WM.js";
// node_modules/framer-motion/dist/es/utils/use-in-view.mjs
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
	const [isInView, setInView] = import_react.useState(initial);
	/**
	* Holds the element the observer was last set up with. Replacing the
	* object (rather than using a ref) re-runs the observer effect.
	*/
	const [observed, observe] = import_react.useState({});
	import_react.useEffect(() => {
		const element = observed.current = ref.current;
		if (!element || once && isInView) return;
		/**
		* Elements observed with the same settings share an observer, as
		* whileInView's do, so many components don't each make one.
		*/
		let isIntersecting = false;
		const stop = observeIntersection(element, {
			root: root && root.current || void 0,
			rootMargin: margin,
			threshold: typeof amount === "number" ? amount : amount === "all" ? 1 : 0
		}, (entry) => {
			if (entry.isIntersecting === isIntersecting) return;
			isIntersecting = entry.isIntersecting;
			setInView(isIntersecting);
			once && isIntersecting && stop();
		});
		return stop;
	}, [
		root,
		ref,
		margin,
		once,
		amount,
		observed
	]);
	/**
	* The ref object never changes, so if the element is attached, swapped
	* or removed after mount (e.g. conditional rendering) the effect above
	* won't re-run by itself. Check after every commit and re-observe,
	* resetting to false as the new element (if any) hasn't been seen yet.
	*/
	import_react.useEffect(() => {
		if (ref.current !== observed.current) {
			once || setInView(false);
			observe({});
		}
	});
	return isInView;
}
// node_modules/lucide-react/dist/esm/icons/flag.mjs
var __iconData$6 = {
	name: "flag",
	size: 24,
	node: [["path", {
		d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
		key: "1jaruq"
	}]]
};
__iconData$6.node;
var Flag = createLucideIcon(__iconData$6);
// node_modules/lucide-react/dist/esm/icons/handshake.mjs
var __iconData$5 = {
	name: "handshake",
	size: 24,
	node: [
		["path", {
			d: "m11 17 2 2a1 1 0 1 0 3-3",
			key: "efffak"
		}],
		["path", {
			d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
			key: "9pr0kb"
		}],
		["path", {
			d: "m21 3 1 11h-2",
			key: "1tisrp"
		}],
		["path", {
			d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
			key: "1uvwmv"
		}],
		["path", {
			d: "M3 4h8",
			key: "1ep09j"
		}]
	]
};
__iconData$5.node;
var Handshake = createLucideIcon(__iconData$5);
// node_modules/lucide-react/dist/esm/icons/layers.mjs
var __iconData$4 = {
	name: "layers",
	size: 24,
	node: [
		["path", {
			d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
			key: "zw3jo"
		}],
		["path", {
			d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
			key: "1wduqc"
		}],
		["path", {
			d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
			key: "kqbvx6"
		}]
	],
	aliases: ["layers-3"]
};
__iconData$4.node;
var Layers = createLucideIcon(__iconData$4);
// node_modules/lucide-react/dist/esm/icons/scale.mjs
var __iconData$3 = {
	name: "scale",
	size: 24,
	node: [
		["path", {
			d: "M12 3v18",
			key: "108xh3"
		}],
		["path", {
			d: "m19 8 3 8a5 5 0 0 1-6 0zV7",
			key: "zcdpyk"
		}],
		["path", {
			d: "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1",
			key: "1yorad"
		}],
		["path", {
			d: "m5 8 3 8a5 5 0 0 1-6 0zV7",
			key: "eua70x"
		}],
		["path", {
			d: "M7 21h10",
			key: "1b0cd5"
		}]
	]
};
__iconData$3.node;
var Scale = createLucideIcon(__iconData$3);
// node_modules/lucide-react/dist/esm/icons/shield-check.mjs
var __iconData$2 = {
	name: "shield-check",
	size: 24,
	node: [["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}], ["path", {
		d: "m9 12 2 2 4-4",
		key: "dzmm74"
	}]]
};
__iconData$2.node;
var ShieldCheck = createLucideIcon(__iconData$2);
// node_modules/lucide-react/dist/esm/icons/target.mjs
var __iconData$1 = {
	name: "target",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "6",
			key: "1vlfrh"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "2",
			key: "1c9p78"
		}]
	]
};
__iconData$1.node;
var Target = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/users.mjs
var __iconData = {
	name: "users",
	size: 24,
	node: [
		["path", {
			d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
			key: "1yyitq"
		}],
		["path", {
			d: "M16 3.128a4 4 0 0 1 0 7.744",
			key: "16gr8j"
		}],
		["path", {
			d: "M22 21v-2a4 4 0 0 0-3-3.87",
			key: "kshegd"
		}],
		["circle", {
			cx: "9",
			cy: "7",
			r: "4",
			key: "nufk8"
		}]
	]
};
__iconData.node;
var Users = createLucideIcon(__iconData);
// src/pages/About.tsx
var import_jsx_runtime = require_jsx_runtime();
var brands = [
	{ title: "DaKa World" },
	{
		title: "DaKa Technologies Limited",
		description: "Independent operating company"
	},
	{ title: "DaKa Fursa" },
	{
		title: "Future DaKa Entities",
		future: true
	}
];
var values = [
	{
		title: "Trust",
		icon: Handshake
	},
	{
		title: "Transparency",
		icon: Search
	},
	{
		title: "Inclusion",
		icon: Users
	},
	{
		title: "Accountability",
		icon: Scale
	},
	{
		title: "Ethical Trade",
		icon: ShieldCheck
	}
];
function About() {
	const treeRef = import_react.useRef(null);
	const treeVisible = useInView(treeRef, {
		once: true,
		amount: .35
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx(Hero, {
			title: /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				"Building a",
				/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
				" connected world",
				/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
				" of ",
				/* @__PURE__ */ import_jsx_runtime.jsx("em", { children: "opportunities." })
			] }),
			description: "About DaKa World",
			image: photos.about,
			variant: "about"
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "section container",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "about-intro",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Reveal, { children: /* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, {
					title: "Who we are",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "DaKa World is a Tanzania-rooted commercial and opportunity ecosystem connecting people, businesses and institutions to opportunities, markets and growth across Tanzania and beyond." })
				}) }), /* @__PURE__ */ import_jsx_runtime.jsx(Photo, {
					className: "about-intro__image",
					image: photos.aboutIntro,
					sizes: "(min-width: 768px) 54vw, 100vw"
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid-two mission-grid",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
					className: "icon-card",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "icon-tile",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Target, { "aria-hidden": "true" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: "Mission" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Make opportunities easier to discover and connect people with trusted counterparties." })] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
					className: "icon-card",
					delay: .08,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "icon-tile",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Flag, { "aria-hidden": "true" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: "Vision" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Build a global network where businesses of every size can reach markets and access opportunities." })] })]
				})]
			})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "section section--mint",
			id: "our-ecosystem",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "container",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, {
					title: "Our ecosystem",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "A coordinated group of brands that helps businesses trade, invest and grow." })
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					ref: treeRef,
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
						className: `brand-tree ${treeVisible ? "brand-tree--visible" : ""}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "brand-node brand-node--root",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: "/media/mark.png",
								alt: ""
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("strong", { children: ["Da", /* @__PURE__ */ import_jsx_runtime.jsx("em", { children: "Ka" })] }), /* @__PURE__ */ import_jsx_runtime.jsx("small", { children: "Master Brand" })] })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("ul", { children: brands.map(({ title, description, future }) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "brand-node",
							children: [future ? /* @__PURE__ */ import_jsx_runtime.jsx(Layers, { "aria-hidden": "true" }) : /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: "/media/mark.png",
								alt: ""
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: title }), description && /* @__PURE__ */ import_jsx_runtime.jsx("small", { children: description })] })]
						}) }, title)) })]
					})
				})]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "section container",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, { title: "Our values" }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "values-grid",
				children: values.map(({ title, icon: Icon }, index) => /* @__PURE__ */ import_jsx_runtime.jsxs(Reveal, {
					delay: index * .14,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { "aria-hidden": "true" }), /* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: title })]
				}, title))
			})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "section section--compact container",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Banner, {
				className: "banner--about",
				title: /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: ["Let’s build opportunities ", /* @__PURE__ */ import_jsx_runtime.jsx("em", { children: "together." })] }),
				image: photos.aboutPartnership,
				actions: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					to: enquiryLink("Business Partnerships"),
					icon: "right",
					children: "Contact Us"
				}),
				children: "We aim to give more businesses access to markets and explore new partnerships in technology, trade and healthcare."
			})
		})
	] });
}
export { About as default };

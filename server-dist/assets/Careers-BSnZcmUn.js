import { a as BriefcaseBusiness, i as CalendarDays, n as filterCareers, r as formatDeadline, t as employmentTypes } from "./careers-CHdMYkgU.js";
import { u as MapPin } from "./schemas-BuYm-7nb.js";
import { t as Search } from "./search-BUiQjXrq.js";
import { S as __toESM, a as Banner, d as Reveal, f as SectionTitle, l as PhotoCard, n as getCareers, o as Button, s as Hero, x as require_react, y as require_jsx_runtime } from "../entry-server.js";
import { t as photos } from "./media-BC9w05WM.js";
// src/pages/Careers.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var culture = [
	{
		title: "Meaningful work",
		description: "Contribute to solutions that create real opportunities and positive impact.",
		image: photos.work
	},
	{
		title: "Collaboration",
		description: "Work with colleagues across disciplines to solve problems together.",
		image: photos.collaboration
	},
	{
		title: "Growth mindset",
		description: "Keep learning, take on new challenges and grow your career with support.",
		image: photos.growth
	}
];
function Opportunities() {
	const [listings, setListings] = import_react.useState({ status: "loading" });
	const [attempt, setAttempt] = import_react.useState(0);
	const [keyword, setKeyword] = import_react.useState("");
	const [department, setDepartment] = import_react.useState("");
	const [employment, setEmployment] = import_react.useState("");
	import_react.useEffect(() => {
		const controller = new AbortController();
		getCareers(controller.signal).then((items) => {
			if (!controller.signal.aborted) setListings({
				status: "ready",
				items
			});
		}, () => {
			if (!controller.signal.aborted) setListings({ status: "error" });
		});
		return () => controller.abort();
	}, [attempt]);
	const items = listings.status === "ready" ? listings.items : [];
	const departments = Array.from(new Set(items.map((job) => job.department))).sort();
	const visible = filterCareers(items, keyword, department, employment);
	const hasFilters = Boolean(keyword || department || employment);
	const clearFilters = () => {
		setKeyword("");
		setDepartment("");
		setEmployment("");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "section section--mint",
		id: "current-opportunities",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "container",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, {
					title: "Current opportunities",
					id: "opportunities-title",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Find a role where you can put your skills to work and develop your experience." })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "career-filters",
					role: "search",
					"aria-labelledby": "opportunities-title",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "search-field",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "sr-only",
									children: "Search opportunities"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Search, {
									size: 19,
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "search",
									placeholder: "Search opportunities",
									value: keyword,
									onChange: (event) => setKeyword(event.target.value)
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "sr-only",
							children: "Department"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							value: department,
							onChange: (event) => setDepartment(event.target.value),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: "",
								children: "All departments"
							}), departments.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("option", { children: item }, item))]
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "sr-only",
							children: "Employment type"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							value: employment,
							onChange: (event) => setEmployment(event.target.value),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: "",
								children: "All employment types"
							}), employmentTypes.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("option", { children: item }, item))]
						})] })
					]
				}),
				listings.status === "loading" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "state-panel",
					role: "status",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "spinner" }), " Loading opportunities…"]
				}),
				listings.status === "error" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "state-panel",
					role: "alert",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: "We couldn’t load opportunities." }),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Please try again in a moment." }),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							className: "button button--primary",
							type: "button",
							onClick: () => {
								setListings({ status: "loading" });
								setAttempt((value) => value + 1);
							},
							children: "Try again"
						})
					]
				}),
				listings.status === "ready" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "sr-only",
					role: "status",
					children: [
						visible.length,
						" ",
						visible.length === 1 ? "opportunity" : "opportunities",
						" found"
					]
				}), visible.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "state-panel",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "icon-tile",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(BriefcaseBusiness, { "aria-hidden": "true" })
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: items.length ? "No matching opportunities" : "No open positions at the moment" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: items.length ? "Try a different keyword or update your filters." : "When a new position opens, you’ll find it listed here." }),
						hasFilters && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							className: "button button--quiet",
							onClick: clearFilters,
							children: "Clear filters"
						})
					]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "career-list",
					role: "list",
					children: visible.map((job, index) => /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
						delay: Math.min(index, 5) * .16,
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "job-row",
							role: "listitem",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: job.title }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: job.department })] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "job-row__meta",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { "aria-hidden": "true" }), job.location] }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(BriefcaseBusiness, { "aria-hidden": "true" }), job.employment_type] }),
										job.application_deadline && /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { "aria-hidden": "true" }), /* @__PURE__ */ import_jsx_runtime.jsx("time", {
											dateTime: job.application_deadline,
											children: formatDeadline(job.application_deadline)
										})] })
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
									to: `/careers/${job.slug}`,
									icon: "right",
									children: ["View details", /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "sr-only",
										children: [" for ", job.title]
									})]
								})
							]
						})
					}, job.id))
				})] })
			]
		})
	});
}
function Careers() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx(Hero, {
			variant: "careers",
			title: /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				"Build the",
				/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
				" ",
				/* @__PURE__ */ import_jsx_runtime.jsx("em", { children: "future with us." })
			] }),
			description: "Create opportunities that help people, businesses and institutions grow and thrive.",
			image: photos.careers,
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				to: "/careers#current-opportunities",
				icon: "down",
				children: "Explore Opportunities"
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "section container",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, {
				title: "Why work with DaKa?",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Help businesses find new opportunities and solve practical challenges in trade, technology and finance." })
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid-three",
				children: culture.map((card, index) => /* @__PURE__ */ import_jsx_runtime.jsx(Reveal, {
					delay: index * .18,
					children: /* @__PURE__ */ import_jsx_runtime.jsx(PhotoCard, { ...card })
				}, card.title))
			})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(Opportunities, {}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "section section--compact container",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Banner, {
				title: /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: ["Explore your next ", /* @__PURE__ */ import_jsx_runtime.jsx("em", { children: "opportunity." })] }),
				image: photos.careerBanner,
				actions: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					to: "/careers#current-opportunities",
					icon: "right",
					children: "Explore Opportunities"
				}),
				children: "See where your skills could help us connect businesses with new markets and opportunities."
			})
		})
	] });
}
export { Careers as default };

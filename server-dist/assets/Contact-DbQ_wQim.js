import { a as useForm, i as u, n as subjectSchema, r as subjects, t as contactSchema } from "./contact-BGjiuipd.js";
import { C as SectionTitle, D as site, M as require_dist, N as require_react, O as ArrowRight, P as __toESM, _ as Button, g as Banner, j as require_jsx_runtime, k as createLucideIcon, v as Hero, w as enquiryLink } from "../entry-server.js";
import { t as MapPin } from "./map-pin-DE_jTnR3.js";
import { t as photos } from "./media-BC9w05WM.js";
// node_modules/lucide-react/dist/esm/icons/mail.mjs
var __iconData$1 = {
	name: "mail",
	size: 24,
	node: [["path", {
		d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
		key: "132q7q"
	}], ["rect", {
		x: "2",
		y: "4",
		width: "20",
		height: "16",
		rx: "2",
		key: "izxlao"
	}]]
};
__iconData$1.node;
var Mail = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/phone.mjs
var __iconData = {
	name: "phone",
	size: 24,
	node: [["path", {
		d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
		key: "9njp5v"
	}]]
};
__iconData.node;
var Phone = createLucideIcon(__iconData);
// src/components/turnstile.tsx
var import_dist = require_dist();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var challenge;
function loadTurnstile() {
	const client = window.turnstile;
	if (client) return Promise.resolve(client);
	if (!challenge) challenge = new Promise((resolve, reject) => {
		const script = document.createElement("script");
		script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
		script.async = true;
		script.onload = () => {
			const api = window.turnstile;
			if (api) resolve(api);
			else {
				script.remove();
				reject(/* @__PURE__ */ new Error("Verification unavailable"));
			}
		};
		script.onerror = () => {
			script.remove();
			reject(/* @__PURE__ */ new Error("Verification unavailable"));
		};
		document.head.append(script);
	}).catch((error) => {
		challenge = void 0;
		throw error;
	});
	return challenge;
}
function TurnstileWidget({ siteKey, onToken, resetKey }) {
	const host = import_react.useRef(null);
	const widget = import_react.useRef(null);
	const [error, setError] = import_react.useState(false);
	const [attempt, setAttempt] = import_react.useState(0);
	import_react.useEffect(() => {
		let active = true;
		loadTurnstile().then((api) => {
			if (!active || !host.current) return;
			const id = api.render(host.current, {
				sitekey: siteKey,
				action: "contact",
				size: window.matchMedia("(max-width: 460px)").matches ? "compact" : "normal",
				callback: (token) => {
					setError(false);
					onToken(token);
				},
				"expired-callback": () => {
					onToken("");
					api.reset(id);
				},
				"error-callback": () => {
					onToken("");
					setError(true);
				}
			});
			widget.current = {
				api,
				id
			};
		}).catch(() => {
			if (active) setError(true);
		});
		return () => {
			active = false;
			if (widget.current) widget.current.api.remove(widget.current.id);
			widget.current = null;
			onToken("");
		};
	}, [
		siteKey,
		onToken,
		attempt
	]);
	import_react.useEffect(() => {
		if (resetKey && widget.current) widget.current.api.reset(widget.current.id);
	}, [resetKey]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "verification",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { ref: host }), error && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			role: "alert",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Verification couldn’t load." }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				className: "text-link",
				type: "button",
				onClick: () => {
					setError(false);
					setAttempt((value) => value + 1);
				},
				children: "Reload verification"
			})]
		})]
	});
}
// src/pages/Contact.tsx
var defaults = {
	full_name: "",
	email: "",
	phone: "",
	subject: "",
	message: "",
	consent: false,
	website: ""
};
var fields = [
	{
		name: "full_name",
		label: "Full name",
		type: "text",
		autoComplete: "name",
		placeholder: "Enter your full name",
		maxLength: 100
	},
	{
		name: "email",
		label: "Email address",
		type: "email",
		autoComplete: "email",
		placeholder: "Enter your email address",
		maxLength: 254
	},
	{
		name: "phone",
		label: "Phone number",
		type: "tel",
		autoComplete: "tel",
		placeholder: "Enter your phone number",
		maxLength: 30
	}
];
function ContactForm() {
	const location = (0, import_dist.useLocation)();
	const [token, setToken] = import_react.useState("");
	import_react.useRef(null);
	const [resetKey, setResetKey] = import_react.useState(0);
	const [feedback, setFeedback] = import_react.useState();
	const { register, handleSubmit, setValue, getValues, reset, formState: { errors, isSubmitting } } = useForm({
		resolver: u(contactSchema),
		defaultValues: defaults
	});
	const [database, setDatabase] = import_react.useState(false);
	import_react.useEffect(() => {
		setDatabase(Boolean(document.querySelector("meta[name=\"daka-workspace\"]")));
	}, []);
	const canSubmit = database || Boolean(null);
	import_react.useEffect(() => {
		const query = new URLSearchParams(location.search);
		const subject = subjectSchema.safeParse(query.get("subject"));
		if (subject.success) setValue("subject", subject.data, { shouldValidate: Boolean(getValues("subject")) });
		const topic = query.get("topic")?.trim().slice(0, 160);
		if (topic && !getValues("message")) setValue("message", `I’d like to enquire about ${topic}.\n\n`);
	}, [
		location.search,
		setValue,
		getValues
	]);
	async function submit(data) {
		if (database) {
			setFeedback(void 0);
			try {
				const response = await fetch("/api/enquiries", {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Accept: "application/json",
						"X-CSRF-TOKEN": document.querySelector("meta[name=\"csrf-token\"]")?.content ?? ""
					},
					body: JSON.stringify({
						name: data.full_name,
						email: data.email,
						phone: data.phone,
						subject: data.subject,
						message: data.message,
						website: data.website
					})
				});
				const result = await response.json();
				if (!response.ok) throw new Error(Object.values(result.errors ?? {}).flat().join(" ") || result.message || "Could not send your message. Please try again.");
				reset(defaults);
				setFeedback({
					success: true,
					text: result.message
				});
			} catch (error) {
				setFeedback({
					success: false,
					text: error instanceof Error ? error.message : "Connection unavailable. Please try again."
				});
			}
			return;
		}
		setFeedback({
			success: false,
			text: "Online submissions are currently unavailable. Please try again later."
		});
	}
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		id: "message-form",
		className: "form-card contact-form-card",
		"aria-labelledby": "message-heading",
		tabIndex: -1,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				id: "message-heading",
				children: "Send us a message"
			}),
			!canSubmit && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "form-notice",
				children: "Online submissions are currently unavailable."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				noValidate: true,
				onSubmit: handleSubmit(submit, () => setFeedback(void 0)),
				"aria-busy": isSubmitting,
				children: [
					fields.map(({ name, label, ...attributes }) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "field",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								htmlFor: name,
								children: [label, name === "phone" && /* @__PURE__ */ import_jsx_runtime.jsx("small", { children: " (optional)" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								...register(name),
								...attributes,
								id: name,
								required: name !== "phone",
								"aria-invalid": Boolean(errors[name]),
								"aria-describedby": errors[name] ? `${name}-error` : void 0
							}),
							errors[name] && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "field-error",
								id: `${name}-error`,
								children: errors[name].message
							})
						]
					}, name)),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "field",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								htmlFor: "subject",
								children: "Subject"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								...register("subject"),
								id: "subject",
								required: true,
								"aria-invalid": Boolean(errors.subject),
								"aria-describedby": errors.subject ? "subject-error" : void 0,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "",
									children: "Select a subject"
								}), subjects.map((subject) => /* @__PURE__ */ import_jsx_runtime.jsx("option", { children: subject }, subject))]
							}),
							errors.subject && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "field-error",
								id: "subject-error",
								children: errors.subject.message
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "field",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								htmlFor: "message",
								children: "Message"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
								...register("message"),
								id: "message",
								rows: 5,
								maxLength: 3e3,
								placeholder: "Type your message here",
								required: true,
								"aria-invalid": Boolean(errors.message),
								"aria-describedby": errors.message ? "message-error" : void 0
							}),
							errors.message && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "field-error",
								id: "message-error",
								children: errors.message.message
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "honeypot",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							htmlFor: "website",
							children: "Website"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							...register("website"),
							id: "website",
							tabIndex: -1,
							autoComplete: "off"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "field",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "consent-field",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								...register("consent"),
								type: "checkbox",
								id: "consent",
								required: true,
								"aria-invalid": Boolean(errors.consent),
								"aria-describedby": errors.consent ? "consent-error" : void 0
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: "consent",
									children: "I agree to the"
								}),
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsxs(import_dist.Link, {
									to: "/privacy",
									target: "_blank",
									rel: "noopener",
									children: ["privacy policy", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "sr-only",
										children: " (opens in a new tab)"
									})]
								}),
								"."
							] })]
						}), errors.consent && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "field-error",
							id: "consent-error",
							children: errors.consent.message
						})]
					}),
					canSubmit && !database && /* @__PURE__ */ import_jsx_runtime.jsx(TurnstileWidget, {
						siteKey: site.turnstileKey,
						onToken: setToken,
						resetKey
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "submit",
						className: "button button--primary",
						disabled: isSubmitting,
						children: isSubmitting ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "spinner" }), " Sending message…"] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: ["Send message ", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, {
							size: 18,
							"aria-hidden": "true"
						})] })
					}),
					feedback && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						role: feedback.success ? "status" : "alert",
						className: feedback.success ? "success-message" : "field-error",
						children: feedback.text
					})
				]
			})
		]
	});
}
function Contact() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx(Hero, {
			title: /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				"Let’s",
				/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
				/* @__PURE__ */ import_jsx_runtime.jsx("em", { children: "connect." })
			] }),
			description: "Have a question, enquiry or partnership idea? We’d like to hear from you.",
			image: photos.contact,
			variant: "contact"
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "section container contact-grid",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(SectionTitle, { title: "Get in touch" }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("dl", {
					className: "contact-list",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("dt", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "icon-tile",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { "aria-hidden": "true" })
						}), "Location"] }), /* @__PURE__ */ import_jsx_runtime.jsx("dd", { children: site.contactAddress || site.location })] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("dt", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "icon-tile",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Mail, { "aria-hidden": "true" })
						}), "Email"] }), /* @__PURE__ */ import_jsx_runtime.jsx("dd", { children: site.contactEmail ? /* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: `mailto:${site.contactEmail}`,
							children: site.contactEmail
						}) : "To be confirmed" })] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("dt", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "icon-tile",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Phone, { "aria-hidden": "true" })
						}), "Telephone"] }), /* @__PURE__ */ import_jsx_runtime.jsx("dd", { children: site.contactPhone ? /* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: `tel:${site.contactPhone.replace(/[^+\d]/g, "")}`,
							children: site.contactPhone
						}) : "To be confirmed" })] })
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "contact-map",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", { children: "Find us in Dar es Salaam" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("iframe", {
							title: "Map of central Dar es Salaam",
							loading: "lazy",
							referrerPolicy: "no-referrer-when-downgrade",
							src: "https://www.openstreetmap.org/export/embed.html?bbox=39.24%2C-6.85%2C39.32%2C-6.78&layer=mapnik"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
							href: "https://www.openstreetmap.org/#map=13/-6.82/39.28",
							target: "_blank",
							rel: "noopener noreferrer",
							children: ["View larger map", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "sr-only",
								children: " (opens in a new tab)"
							})]
						})
					]
				})
			] }), /* @__PURE__ */ import_jsx_runtime.jsx(ContactForm, {})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "section section--mint",
			children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "container",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Banner, {
					light: true,
					title: /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: ["Let’s create opportunities ", /* @__PURE__ */ import_jsx_runtime.jsx("em", { children: "together." })] }),
					image: photos.contactPartnership,
					actions: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						to: enquiryLink("Business Partnerships"),
						icon: "right",
						children: "Explore Partnerships"
					}),
					children: "Explore a partnership that connects your business with new markets, organisations or financing partners."
				})
			})
		})
	] });
}
export { Contact as default };

import { n as BriefcaseBusiness } from "./calendar-days-BMXGJp4S.js";
import { M as require_dist, N as require_react, P as __toESM, T as Logo, i as employmentTypes, j as require_jsx_runtime, k as createLucideIcon, r as careerSchema, s as jobStatuses } from "../entry-server.js";
import { a as useForm, i as u, r as subjects } from "./contact-BGjiuipd.js";
import { t as JobDetails } from "./job-details-DjMyrqPW.js";
// node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var __iconData$6 = {
	name: "arrow-left",
	size: 24,
	node: [["path", {
		d: "m12 19-7-7 7-7",
		key: "1l729n"
	}], ["path", {
		d: "M19 12H5",
		key: "x3x0zl"
	}]]
};
__iconData$6.node;
var ArrowLeft = createLucideIcon(__iconData$6);
// node_modules/lucide-react/dist/esm/icons/clipboard-list.mjs
var __iconData$5 = {
	name: "clipboard-list",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "4",
			x: "8",
			y: "2",
			rx: "1",
			ry: "1",
			key: "tgr4d6"
		}],
		["path", {
			d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
			key: "116196"
		}],
		["path", {
			d: "M12 11h4",
			key: "1jrz19"
		}],
		["path", {
			d: "M12 16h4",
			key: "n85exb"
		}],
		["path", {
			d: "M8 11h.01",
			key: "1dfujw"
		}],
		["path", {
			d: "M8 16h.01",
			key: "18s6g9"
		}]
	]
};
__iconData$5.node;
var ClipboardList = createLucideIcon(__iconData$5);
// node_modules/lucide-react/dist/esm/icons/eye.mjs
var __iconData$4 = {
	name: "eye",
	size: 24,
	node: [["path", {
		d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
		key: "1nclc0"
	}], ["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]]
};
__iconData$4.node;
var Eye = createLucideIcon(__iconData$4);
// node_modules/lucide-react/dist/esm/icons/file-text.mjs
var __iconData$3 = {
	name: "file-text",
	size: 24,
	node: [
		["path", {
			d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
			key: "1oefj6"
		}],
		["path", {
			d: "M14 2v5a1 1 0 0 0 1 1h5",
			key: "wfsgrz"
		}],
		["path", {
			d: "M10 9H8",
			key: "b1mrlr"
		}],
		["path", {
			d: "M16 13H8",
			key: "t4e002"
		}],
		["path", {
			d: "M16 17H8",
			key: "z1uh3a"
		}]
	]
};
__iconData$3.node;
var FileText = createLucideIcon(__iconData$3);
// node_modules/lucide-react/dist/esm/icons/inbox.mjs
var __iconData$2 = {
	name: "inbox",
	size: 24,
	node: [["polyline", {
		points: "22 12 16 12 14 15 10 15 8 12 2 12",
		key: "o97t9d"
	}], ["path", {
		d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11",
		key: "1gpv7n"
	}]]
};
__iconData$2.node;
var Inbox = createLucideIcon(__iconData$2);
// node_modules/lucide-react/dist/esm/icons/log-out.mjs
var __iconData$1 = {
	name: "log-out",
	size: 24,
	node: [
		["path", {
			d: "m16 17 5-5-5-5",
			key: "1bji2h"
		}],
		["path", {
			d: "M21 12H9",
			key: "dn1m92"
		}],
		["path", {
			d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
			key: "1uf3rs"
		}]
	]
};
__iconData$1.node;
var LogOut = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/plus.mjs
var __iconData = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
__iconData.node;
var Plus = createLucideIcon(__iconData);
// src/pages/admin/auth.ts
var import_dist = require_dist();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function useAdminAccess() {
	const [access, setAccess] = import_react.useState("unavailable");
	import_react.useEffect(() => {}, []);
	return access;
}
// src/pages/admin/admin-data.ts
function useAdminPage(load) {
	const [state, setState] = import_react.useState({
		rows: [],
		count: 0,
		pending: true,
		error: false
	});
	const [version, setVersion] = import_react.useState(0);
	import_react.useEffect(() => {
		const controller = new AbortController();
		const timer = window.setTimeout(() => {
			setState((current) => ({
				...current,
				pending: true,
				error: false
			}));
			load(controller.signal).then(({ rows, count }) => {
				if (!controller.signal.aborted) setState({
					rows,
					count,
					pending: false,
					error: false
				});
			}, () => {
				if (!controller.signal.aborted) setState({
					rows: [],
					count: 0,
					pending: false,
					error: true
				});
			});
		}, 180);
		return () => {
			window.clearTimeout(timer);
			controller.abort();
		};
	}, [load, version]);
	return {
		...state,
		refresh: () => setVersion((value) => value + 1)
	};
}
// src/pages/admin/Pagination.tsx
var import_jsx_runtime = require_jsx_runtime();
function Pagination({ page, count, pending, setPage }) {
	const pages = Math.max(1, Math.ceil(count / 20));
	if (pages === 1 && page === 0) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "admin-pagination",
		"aria-label": "Pagination",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				className: "button button--quiet",
				type: "button",
				disabled: pending || page === 0,
				onClick: () => setPage(page - 1),
				children: "Previous"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
				"Page ",
				page + 1,
				" of ",
				Math.max(page + 1, pages)
			] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				className: "button button--quiet",
				type: "button",
				disabled: pending || page + 1 >= pages,
				onClick: () => setPage(page + 1),
				children: "Next"
			})
		]
	});
}
// src/pages/admin/CareerManager.tsx
var empty = {
	title: "",
	slug: "",
	department: "",
	location: "",
	employment_type: "Full-time",
	short_description: "",
	description: "",
	responsibilities: "",
	qualifications: "",
	requirements: "",
	application_url: "",
	application_instructions: "",
	application_deadline: ""
};
var fields = [
	{
		name: "title",
		label: "Job title",
		type: "text",
		max: 160
	},
	{
		name: "slug",
		label: "URL slug",
		type: "text",
		max: 100
	},
	{
		name: "department",
		label: "Department",
		type: "text",
		max: 160
	},
	{
		name: "location",
		label: "Location",
		type: "text",
		max: 160
	},
	{
		name: "employment_type",
		label: "Employment type",
		type: "select"
	},
	{
		name: "application_deadline",
		label: "Application deadline (Tanzania time)",
		type: "date"
	},
	{
		name: "short_description",
		label: "Short description",
		type: "textarea",
		max: 400
	},
	{
		name: "description",
		label: "Job description",
		type: "textarea",
		max: 12e3
	},
	{
		name: "responsibilities",
		label: "Responsibilities (one per line)",
		type: "textarea",
		max: 12e3
	},
	{
		name: "qualifications",
		label: "Qualifications (one per line)",
		type: "textarea",
		max: 12e3
	},
	{
		name: "requirements",
		label: "Requirements (one per line)",
		type: "textarea",
		max: 12e3
	},
	{
		name: "application_url",
		label: "Application URL",
		type: "url",
		max: 2048
	},
	{
		name: "application_instructions",
		label: "Application instructions",
		type: "textarea",
		max: 12e3
	}
];
function CareerEditor({ job, onClose, onSaved }) {
	const [preview, setPreview] = import_react.useState(null);
	const [error, setError] = import_react.useState("");
	const { register, setValue, getFieldState, handleSubmit, formState: { errors, isSubmitting } } = useForm({
		resolver: u(careerSchema),
		defaultValues: job ? {
			...job,
			application_url: job.application_url ?? "",
			application_deadline: job.application_deadline ?? ""
		} : empty
	});
	const title = register("title");
	async function save(values) {}
	function showPreview(values) {
		const now = (/* @__PURE__ */ new Date()).toISOString();
		setPreview({
			...values,
			id: job?.id ?? "",
			status: job?.status ?? "draft",
			published_at: job?.published_at ?? null,
			created_at: job?.created_at ?? now,
			updated_at: job?.updated_at ?? now,
			application_url: values.application_url || null,
			application_deadline: values.application_deadline || null
		});
	}
	if (preview) return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "admin-preview",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
			type: "button",
			className: "button button--quiet",
			onClick: () => setPreview(null),
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowLeft, {
				size: 18,
				"aria-hidden": "true"
			}), " Back to editor"]
		}), /* @__PURE__ */ import_jsx_runtime.jsx(JobDetails, {
			job: preview,
			preview: true
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
		/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
			type: "button",
			className: "button button--quiet admin-back",
			onClick: onClose,
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowLeft, {
				size: 18,
				"aria-hidden": "true"
			}), " All career opportunities"]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: job ? "Edit opportunity" : "New opportunity" }),
		/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			className: "form-card admin-editor",
			onSubmit: handleSubmit(save),
			noValidate: true,
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "admin-form-grid",
					children: fields.map((field) => {
						const { name, label, type } = field;
						const control = {
							id: name,
							"aria-invalid": Boolean(errors[name]),
							"aria-describedby": errors[name] ? `error-${name}` : void 0,
							...register(name)
						};
						return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `field ${type === "textarea" ? "full-row" : ""}`,
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									htmlFor: name,
									children: label
								}),
								type === "select" ? /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									...control,
									children: employmentTypes.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("option", { children: item }, item))
								}) : type === "textarea" ? /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
									...control,
									rows: name === "description" ? 6 : 3,
									maxLength: field.max
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									...control,
									type,
									maxLength: "max" in field ? field.max : void 0,
									onChange: name !== "title" ? control.onChange : (event) => {
										title.onChange(event);
										if (!job && !getFieldState("slug").isTouched) setValue("slug", event.target.value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").slice(0, 100).replace(/^-|-$/g, ""));
									}
								}),
								errors[name] && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "field-error",
									id: `error-${name}`,
									children: errors[name].message
								})
							]
						}, name);
					})
				}),
				error && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "field-error",
					role: "alert",
					children: error
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "actions",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						className: "button button--primary",
						type: "submit",
						disabled: isSubmitting,
						children: isSubmitting ? "Saving…" : job ? "Save changes" : "Save draft"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						className: "button button--quiet",
						type: "button",
						disabled: isSubmitting,
						onClick: () => {
							handleSubmit(showPreview)();
						},
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Eye, {
							size: 17,
							"aria-hidden": "true"
						}), " Preview"]
					})]
				})
			]
		})
	] });
}
var operations = {
	draft: [{
		label: "Publish",
		to: "published"
	}, {
		label: "Archive",
		to: "archived"
	}],
	published: [
		{
			label: "Unpublish",
			to: "draft"
		},
		{
			label: "Close",
			to: "closed"
		},
		{
			label: "Archive",
			to: "archived"
		}
	],
	closed: [{
		label: "Publish",
		to: "published"
	}, {
		label: "Archive",
		to: "archived"
	}],
	archived: [{
		label: "Restore draft",
		to: "draft"
	}]
};
function CareerManager({ creating, onCreateChange }) {
	const [editing, setEditing] = import_react.useState();
	const [previewing, setPreviewing] = import_react.useState();
	const [status, setStatus] = import_react.useState("");
	const [page, setPage] = import_react.useState(0);
	const [action, setAction] = import_react.useState("");
	const [feedback, setFeedback] = import_react.useState();
	const { rows, count, pending, error, refresh } = useAdminPage(import_react.useCallback(async (signal) => {
		throw new Error("Database unavailable");
	}, [page, status]));
	import_react.useEffect(() => {
		if (!pending && !error && page > 0 && page * 20 >= count) setPage(Math.max(0, Math.ceil(count / 20) - 1));
	}, [
		count,
		error,
		page,
		pending
	]);
	async function mutate(job, next) {}
	const closeEditor = () => {
		setEditing(void 0);
		onCreateChange(false);
	};
	if (creating || editing) return /* @__PURE__ */ import_jsx_runtime.jsx(CareerEditor, {
		job: creating ? void 0 : editing,
		onClose: closeEditor,
		onSaved: () => {
			closeEditor();
			refresh();
			setFeedback({
				error: false,
				text: "Opportunity saved."
			});
		}
	}, creating ? "new" : editing?.id);
	if (previewing) return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "admin-preview",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
			className: "button button--quiet admin-back",
			type: "button",
			onClick: () => setPreviewing(void 0),
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowLeft, {
				size: 18,
				"aria-hidden": "true"
			}), " All career opportunities"]
		}), /* @__PURE__ */ import_jsx_runtime.jsx(JobDetails, {
			job: previewing,
			preview: true
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
		/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "admin-heading",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Career opportunities" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "admin-lead",
				children: "Create, preview and manage published and draft roles."
			})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				className: "button button--primary",
				type: "button",
				onClick: () => onCreateChange(true),
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, {
					size: 18,
					"aria-hidden": "true"
				}), " Create opportunity"]
			})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "admin-filters field",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
				htmlFor: "job-status",
				children: "Status"
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
				id: "job-status",
				value: status,
				onChange: (event) => {
					setStatus(event.target.value);
					setPage(0);
				},
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
					value: "",
					children: "All statuses"
				}), jobStatuses.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
					value: item,
					children: item[0].toUpperCase() + item.slice(1)
				}, item))]
			})]
		}),
		feedback && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: feedback.error ? "field-error" : "success-message",
			role: feedback.error ? "alert" : "status",
			children: feedback.text
		}),
		pending && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			role: "status",
			children: "Loading opportunities…"
		}),
		error && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
			role: "alert",
			children: ["Couldn’t load opportunities. ", /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				className: "text-link",
				type: "button",
				onClick: refresh,
				children: "Try again"
			})]
		}),
		!pending && !error && !rows.length && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "state-panel",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "No opportunities to display" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Create a new opportunity or choose another status." })]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("ul", {
			className: "admin-list",
			"aria-busy": pending,
			children: rows.map((job) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
				className: "form-card",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "admin-list__heading",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: job.title }), /* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
						job.department,
						" · ",
						job.location,
						" · ",
						job.employment_type
					] })] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: `status-pill status-pill--${job.status}`,
						children: job.status
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "actions admin-row-actions",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							className: "button button--quiet",
							disabled: pending || Boolean(action),
							onClick: () => setEditing(job),
							children: "Edit"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							className: "button button--quiet",
							disabled: pending || Boolean(action),
							onClick: () => setPreviewing(job),
							children: "Preview"
						}),
						operations[job.status].map(({ label, to }) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							className: `button button--${to === "published" ? "primary" : "quiet"}`,
							disabled: pending || Boolean(action),
							onClick: () => {
								mutate(job, to);
							},
							children: label
						}, to)),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							className: "button button--danger",
							disabled: pending || Boolean(action),
							onClick: () => {
								mutate(job, "delete");
							},
							children: "Delete"
						})
					]
				})]
			}, job.id))
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(Pagination, {
			page,
			count,
			pending,
			setPage
		})
	] });
}
// src/pages/admin/EnquiryManager.tsx
function EnquiryManager() {
	const [keyword, setKeyword] = import_react.useState("");
	const [subject, setSubject] = import_react.useState("");
	const [page, setPage] = import_react.useState(0);
	const [action, setAction] = import_react.useState("");
	const [feedback, setFeedback] = import_react.useState();
	const { rows, count, pending, error, refresh } = useAdminPage(import_react.useCallback(async (signal) => {
		throw new Error("Database unavailable");
	}, [
		keyword,
		page,
		subject
	]));
	async function update(enquiry, status) {}
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Contact enquiries" }),
		/* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "admin-lead",
			children: "Read incoming messages, filter by subject and track their status."
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "admin-filters admin-filters--wide",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "field",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
					htmlFor: "enquiry-search",
					children: "Search enquiries"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
					id: "enquiry-search",
					type: "search",
					placeholder: "Name, email or message",
					value: keyword,
					onChange: (event) => {
						setKeyword(event.target.value);
						setPage(0);
					}
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "field",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
					htmlFor: "enquiry-subject",
					children: "Enquiry type"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
					id: "enquiry-subject",
					value: subject,
					onChange: (event) => {
						setSubject(event.target.value);
						setPage(0);
					},
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
						value: "",
						children: "All enquiry types"
					}), subjects.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("option", { children: item }, item))]
				})]
			})]
		}),
		feedback && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: feedback.error ? "field-error" : "success-message",
			role: feedback.error ? "alert" : "status",
			children: feedback.text
		}),
		pending && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			role: "status",
			children: "Loading enquiries…"
		}),
		error && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
			role: "alert",
			children: ["Couldn’t load enquiries. ", /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				className: "text-link",
				type: "button",
				onClick: refresh,
				children: "Try again"
			})]
		}),
		!pending && !error && !rows.length && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "state-panel",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "No enquiries found" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Enquiries that match your search will be listed here." })]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("ul", {
			className: "admin-list",
			"aria-busy": pending,
			children: rows.map((enquiry) => /* @__PURE__ */ import_jsx_runtime.jsx("li", {
				className: "form-card",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("details", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("summary", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: enquiry.subject }), /* @__PURE__ */ import_jsx_runtime.jsxs("small", { children: [
					enquiry.full_name,
					" · ",
					/* @__PURE__ */ import_jsx_runtime.jsx("time", {
						dateTime: enquiry.created_at,
						children: new Date(enquiry.created_at).toLocaleDateString("en-TZ")
					})
				] })] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: `status-pill status-pill--${enquiry.status}`,
					children: enquiry.status
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "enquiry-detail",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("dl", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", { children: "Email" }), /* @__PURE__ */ import_jsx_runtime.jsx("dd", { children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
								href: `mailto:${enquiry.email}`,
								children: enquiry.email
							}) })] }),
							enquiry.phone && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", { children: "Telephone" }), /* @__PURE__ */ import_jsx_runtime.jsx("dd", { children: enquiry.phone })] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("dt", { children: "Privacy consent" }), /* @__PURE__ */ import_jsx_runtime.jsx("dd", { children: enquiry.consent ? "Given" : "Missing" })] })
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "preserve-lines",
							children: enquiry.message
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "actions admin-row-actions",
							children: [enquiry.status === "new" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								className: "button button--quiet",
								disabled: pending || Boolean(action),
								onClick: () => {
									update(enquiry, "read");
								},
								children: "Mark as read"
							}), enquiry.status !== "resolved" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								className: "button button--primary",
								disabled: pending || Boolean(action),
								onClick: () => {
									update(enquiry, "resolved");
								},
								children: "Mark as resolved"
							})]
						})
					]
				})] })
			}, enquiry.id))
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(Pagination, {
			page,
			count,
			pending,
			setPage
		})
	] });
}
// src/pages/admin/Admin.tsx
var links = [
	{
		id: "overview",
		title: "Overview",
		icon: ClipboardList
	},
	{
		id: "careers",
		title: "Careers",
		icon: BriefcaseBusiness
	},
	{
		id: "enquiries",
		title: "Enquiries",
		icon: Inbox
	}
];
var metrics = [
	{
		title: "Total career opportunities",
		icon: BriefcaseBusiness,
		table: "career_opportunities"
	},
	{
		title: "Published opportunities",
		icon: FileText,
		table: "career_opportunities",
		status: "published"
	},
	{
		title: "Draft opportunities",
		icon: FileText,
		table: "career_opportunities",
		status: "draft"
	},
	{
		title: "Closed opportunities",
		icon: FileText,
		table: "career_opportunities",
		status: "closed"
	},
	{
		title: "New contact enquiries",
		icon: Inbox,
		table: "contact_enquiries",
		status: "new"
	}
];
function Overview() {
	const [counts, setCounts] = import_react.useState();
	const [error, setError] = import_react.useState(false);
	const [attempt, setAttempt] = import_react.useState(0);
	import_react.useEffect(() => {}, [attempt]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Dashboard overview" }),
		/* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "admin-lead",
			children: "Manage career opportunities and contact enquiries."
		}),
		error && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "admin-alert",
			role: "alert",
			children: ["Unable to load dashboard totals.", /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				className: "text-link",
				type: "button",
				onClick: () => {
					setError(false);
					setAttempt((value) => value + 1);
				},
				children: "Try again"
			})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "admin-metrics",
			"aria-busy": !counts && !error,
			children: metrics.map(({ title, icon: Icon }, index) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
				className: "form-card admin-metric",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "icon-tile",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, { "aria-hidden": "true" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: counts?.[index] ?? "—" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: title })
				]
			}, title))
		})
	] });
}
async function signOut() {
	const result = await void 0;
	if (result?.error) throw result.error;
}
function Login({ denied = false, unavailable = false }) {
	const [pending, setPending] = import_react.useState(false);
	const [error, setError] = import_react.useState("");
	async function submit(event) {
		event.preventDefault();
	}
	return /* @__PURE__ */ import_jsx_runtime.jsx("main", {
		className: "admin-login",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "form-card",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(Logo, {}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Administrator sign in" }),
				denied ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "field-error",
					role: "alert",
					children: "This account does not have administrator access."
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					className: "button button--quiet",
					onClick: () => {
						signOut().catch(() => setError("Sign-out failed. Please try again."));
					},
					children: "Use a different account"
				})] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [unavailable && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "form-notice",
					role: "status",
					children: "Administrator sign-in is currently unavailable."
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: submit,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "field",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								htmlFor: "admin-email",
								children: "Email address"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								id: "admin-email",
								name: "email",
								type: "email",
								autoComplete: "username",
								required: true
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "field",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								htmlFor: "admin-password",
								children: "Password"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								id: "admin-password",
								name: "password",
								type: "password",
								autoComplete: "current-password",
								required: true
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							className: "button button--primary",
							disabled: pending || unavailable,
							type: "submit",
							children: pending ? "Signing in…" : "Sign in"
						})
					]
				})] }),
				error && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "field-error",
					role: "alert",
					children: error
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("a", {
					href: "/",
					className: "text-link",
					children: "Back to DaKa World"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("a", {
					href: "/admin/preview",
					className: "text-link",
					children: "Open local marketplace admin preview"
				})
			]
		})
	});
}
function Dashboard() {
	const [view, setView] = import_react.useState("overview");
	const [newCareer, setNewCareer] = import_react.useState(false);
	const [error, setError] = import_react.useState("");
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "admin-shell",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("a", {
				className: "skip-link",
				href: "#admin-content",
				children: "Skip to dashboard content"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "admin-header",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Logo, {}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "actions",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "/admin/preview",
							className: "button button--quiet",
							children: "Marketplace admin preview"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							className: "button button--primary",
							onClick: () => {
								setView("careers");
								setNewCareer(true);
							},
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, {
								size: 17,
								"aria-hidden": "true"
							}), " New opportunity"]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							className: "button button--quiet",
							onClick: () => {
								signOut().catch(() => setError("Sign-out failed. Please try again."));
							},
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, {
								size: 16,
								"aria-hidden": "true"
							}), " Sign out"]
						})
					]
				})]
			}),
			error && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "admin-alert",
				role: "alert",
				children: error
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "admin-layout",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("nav", {
					className: "admin-sidebar",
					"aria-label": "Dashboard",
					children: links.map(({ id, title, icon: Icon }) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						className: view === id ? "active" : "",
						type: "button",
						"aria-current": view === id ? "page" : void 0,
						onClick: () => {
							setNewCareer(false);
							setView(id);
						},
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
							size: 19,
							"aria-hidden": "true"
						}), title]
					}, id))
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("main", {
					className: "admin-main",
					id: "admin-content",
					children: [
						view === "overview" && /* @__PURE__ */ import_jsx_runtime.jsx(Overview, {}),
						view === "careers" && /* @__PURE__ */ import_jsx_runtime.jsx(CareerManager, {
							creating: newCareer,
							onCreateChange: setNewCareer
						}),
						view === "enquiries" && /* @__PURE__ */ import_jsx_runtime.jsx(EnquiryManager, {})
					]
				})]
			})
		]
	});
}
function Admin() {
	const { pathname } = (0, import_dist.useLocation)();
	const access = useAdminAccess();
	if (access === "checking") return /* @__PURE__ */ import_jsx_runtime.jsx("main", {
		className: "admin-login",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			role: "status",
			children: "Checking administrator access…"
		})
	});
	if (pathname === "/admin/login") return access === "allowed" ? /* @__PURE__ */ import_jsx_runtime.jsx(import_dist.Navigate, {
		to: "/admin",
		replace: true
	}) : /* @__PURE__ */ import_jsx_runtime.jsx(Login, {
		denied: access === "denied",
		unavailable: access === "unavailable"
	});
	return access === "allowed" ? /* @__PURE__ */ import_jsx_runtime.jsx(Dashboard, {}) : /* @__PURE__ */ import_jsx_runtime.jsx(import_dist.Navigate, {
		to: "/admin/login",
		replace: true
	});
}
export { Admin as default };

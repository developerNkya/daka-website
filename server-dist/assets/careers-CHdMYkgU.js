import { _ as createLucideIcon } from "../entry-server.js";
import { a as literal, c as union, l as _isoDate, n as _enum, o as object, s as string, t as ZodISODate } from "./schemas-BuYm-7nb.js";
// node_modules/lucide-react/dist/esm/icons/briefcase-business.mjs
var __iconData$1 = {
	name: "briefcase-business",
	size: 24,
	node: [
		["path", {
			d: "M12 12h.01",
			key: "1mp3jc"
		}],
		["path", {
			d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",
			key: "1ksdt3"
		}],
		["path", {
			d: "M22 13a18.15 18.15 0 0 1-20 0",
			key: "12hx5q"
		}],
		["rect", {
			width: "20",
			height: "14",
			x: "2",
			y: "6",
			rx: "2",
			key: "i6l2r4"
		}]
	]
};
__iconData$1.node;
var BriefcaseBusiness = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/calendar-days.mjs
var __iconData = {
	name: "calendar-days",
	size: 24,
	node: [
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}],
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}],
		["path", {
			d: "M3 9h18",
			key: "1pudct"
		}],
		["path", {
			d: "M8 13h.01",
			key: "1sbv64"
		}],
		["path", {
			d: "M12 13h.01",
			key: "y0uutt"
		}],
		["path", {
			d: "M16 13h.01",
			key: "wip0gl"
		}],
		["path", {
			d: "M8 17h.01",
			key: "p3bg7i"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}],
		["path", {
			d: "M16 17h.01",
			key: "ql8jdd"
		}]
	]
};
__iconData.node;
var CalendarDays = createLucideIcon(__iconData);
// node_modules/zod/v4/classic/iso.js
function date(params) {
	return _isoDate(ZodISODate, params);
}
// shared/careers.ts
var employmentTypes = [
	"Full-time",
	"Part-time",
	"Contract",
	"Internship",
	"Temporary",
	"Volunteer"
];
var shortText = (label) => string().trim().min(1, `Enter the ${label}.`).max(160);
var body = string().trim().max(12e3);
object({
	title: shortText("job title"),
	slug: string().trim().min(1, "Enter a slug.").max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens."),
	department: shortText("department"),
	location: shortText("location"),
	employment_type: _enum(employmentTypes),
	short_description: string().trim().min(1, "Enter a short description.").max(400),
	description: body.min(1, "Enter a job description."),
	responsibilities: body,
	qualifications: body,
	requirements: body,
	application_url: string().trim().max(2048).refine((value) => {
		if (!value) return true;
		try {
			const url = new URL(value);
			return url.protocol === "https:" && !url.username && !url.password;
		} catch {
			return false;
		}
	}, "Enter a valid HTTPS application URL."),
	application_instructions: body,
	application_deadline: union([date(), literal("")])
});
function formatDeadline(value) {
	return new Intl.DateTimeFormat("en-TZ", {
		dateStyle: "long",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(`${value}T00:00:00Z`));
}
function filterCareers(careers, keyword, department, employment) {
	const terms = keyword.trim().toLowerCase().split(/\s+/).filter(Boolean);
	return careers.filter((job) => {
		const searchable = [
			job.title,
			job.department,
			job.location,
			job.employment_type,
			job.short_description
		].join(" ").toLowerCase();
		return (!department || job.department === department) && (!employment || job.employment_type === employment) && terms.every((term) => searchable.includes(term));
	});
}
export { BriefcaseBusiness as a, CalendarDays as i, filterCareers as n, formatDeadline as r, employmentTypes as t };

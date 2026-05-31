import { form } from "./form-data.js";

const DEFAULT_LOCALE = "sv";
const SUPPORTED_LOCALES = ["sv", "en"];
const LOCALE_STORAGE_KEY = "walkthrough.locale";

function loadLocale() {
	try {
		const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
		if (stored && SUPPORTED_LOCALES.includes(stored)) return stored;
	} catch {
		// localStorage unavailable (private mode, file://) — fall through
	}
	return DEFAULT_LOCALE;
}

function saveLocale(locale) {
	try {
		localStorage.setItem(LOCALE_STORAGE_KEY, locale);
	} catch {
		// noop — locale just won't persist this session
	}
}

const ui = {
	sv: {
		start: "Börja",
		prev: "Föregående",
		next: "Nästa",
		finish: "Klar",
		skip: "Hoppa över",
		counter: (i, n) => `${i} / ${n}`,
		section: "Avsnitt",
		followUp: "Följdfråga",
		kbdHint: "för att navigera",
		typeRadio: "Ett val",
		typeCheckbox: "Flera val",
		typeLongText: "Fritext",
		typeText: "Kort text",
		end: {
			eyebrow: "Demo slut",
			title: "Tack — det var demoflödet.",
			body: "Detta är en presentations-prototyp. Inga svar har sparats. Använd pilarna för att gå tillbaka.",
		},
		over: "Översikt",
	},
	en: {
		start: "Start",
		prev: "Back",
		next: "Next",
		finish: "Done",
		skip: "Skip",
		counter: (i, n) => `${i} / ${n}`,
		section: "Section",
		followUp: "Follow-up",
		kbdHint: "to navigate",
		typeRadio: "Single choice",
		typeCheckbox: "Multiple choice",
		typeLongText: "Long text",
		typeText: "Short text",
		end: {
			eyebrow: "Demo end",
			title: "Thanks — that's the demo flow.",
			body: "This is a presentation prototype. No answers were saved. Use the arrows to step back.",
		},
		over: "Overview",
	},
};

const state = {
	locale: loadLocale(),
	index: 0,
	slides: [],
};

const l = (s) => (s && s[state.locale]) ?? (s && s.en) ?? (s && s.sv) ?? "";

function buildSlides() {
	const slides = [];
	slides.push({ kind: "title" });
	for (const section of form.sections) {
		const resolved = section.fieldKeys
			.map((k) => form.fields.find((f) => f.key === k))
			.filter(Boolean);
		resolved.forEach((field, idx) => {
			slides.push({
				kind: "question",
				section,
				field,
				sectionIndex: idx + 1,
				sectionTotal: resolved.length,
			});
		});
	}
	slides.push({ kind: "end" });
	return slides;
}

function renderTitleSlide() {
	const t = ui[state.locale];
	return `
		<section class="slide title-slide" data-kind="title">
			<div class="slide-inner">
				<div class="eyebrow">${t.over} · ${form.sections.length} ${t.section.toLowerCase()}</div>
				<h1>${escapeHtml(l(form.title))}</h1>
				<p>${escapeHtml(l(form.description))}</p>
				<div class="intro-note">${escapeHtml(l(form.intro))}</div>
				<div class="kbd-hint" aria-hidden="true">
					<kbd>←</kbd> <kbd>→</kbd> <kbd>space</kbd> · ${t.kbdHint}
				</div>
			</div>
		</section>
	`;
}

function renderEndSlide() {
	const t = ui[state.locale].end;
	return `
		<section class="slide end-slide" data-kind="end">
			<div class="slide-inner">
				<div class="eyebrow">${t.eyebrow}</div>
				<h1>${t.title}</h1>
				<p>${t.body}</p>
			</div>
		</section>
	`;
}

function fieldTypeLabel(field) {
	const t = ui[state.locale];
	if (field.type === "radio") return t.typeRadio;
	if (field.type === "checkbox") return t.typeCheckbox;
	if (field.type === "longText") return t.typeLongText;
	if (field.type === "text") return t.typeText;
	return field.type;
}

function renderQuestionSlide({ section, field }) {
	const sectionLine = `
		<div class="section-header">
			<span class="num">${section.number}</span>
			<span>${escapeHtml(l(section.title))}</span>
			<span class="sep">·</span>
			<span class="time">${escapeHtml(l(section.time))}</span>
			<span class="type-pill">${escapeHtml(fieldTypeLabel(field))}</span>
		</div>
	`;
	const help = field.help && l(field.help)
		? `<p class="help">${escapeHtml(l(field.help))}</p>`
		: "";
	const body = renderFieldBody(field);
	return `
		<section class="slide" data-kind="question" data-field-key="${field.key}">
			<div class="slide-inner">
				${sectionLine}
				<div class="question">
					<h2>${escapeHtml(l(field.label))}</h2>
					${help}
					${body}
				</div>
			</div>
		</section>
	`;
}

function renderFieldBody(field) {
	if (field.type === "longText" || field.type === "text") {
		const placeholder = field.placeholder ? escapeHtml(l(field.placeholder)) : "";
		const tag = field.type === "longText" ? "textarea" : "input";
		const attr = field.type === "longText" ? "" : `type="text"`;
		return `
			<div class="long-text">
				<${tag} ${attr} placeholder="${placeholder}"></${tag}>
			</div>
		`;
	}
	if (field.type === "radio" || field.type === "checkbox") {
		const marker = field.type === "radio" ? "radio" : "check";
		const options = field.options
			.map((opt) => renderOption(opt, marker))
			.join("");
		return `<div class="options">${options}</div>`;
	}
	return `<div class="long-text"><em>Unsupported field type: ${field.type}</em></div>`;
}

function renderOption(opt, marker) {
	const t = ui[state.locale];
	const followUp = opt.input
		? `
			<div class="follow-up">
				<span class="follow-up-hint">${t.followUp}</span>
				${
					opt.input.type === "longText"
						? `<textarea placeholder="${opt.input.placeholder ? escapeHtml(l(opt.input.placeholder)) : ""}"></textarea>`
						: `<input type="${followUpInputType(opt.input.type)}" placeholder="${opt.input.placeholder ? escapeHtml(l(opt.input.placeholder)) : ""}">`
				}
			</div>
		`
		: "";
	return `
		<label class="option" data-marker="${marker}">
			<span class="marker" aria-hidden="true"></span>
			<span class="body">
				<span class="label">${escapeHtml(l(opt.label))}</span>
				${followUp}
			</span>
		</label>
	`;
}

function followUpInputType(t) {
	if (t === "email") return "email";
	if (t === "tel") return "tel";
	if (t === "date") return "date";
	if (t === "handle" || t === "url") return "url";
	return "text";
}

function escapeHtml(s) {
	return String(s)
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

function render() {
	state.slides = buildSlides();
	const html = state.slides
		.map((s) => {
			if (s.kind === "title") return renderTitleSlide();
			if (s.kind === "end") return renderEndSlide();
			return renderQuestionSlide(s);
		})
		.join("");
	document.getElementById("track").innerHTML = html;
	updateNav();
	updateLocaleButtons();
}

function updateNav() {
	const t = ui[state.locale];
	const total = state.slides.length;
	const i = state.index;
	const slide = state.slides[i];
	const last = i === total - 1;
	const first = i === 0;

	document.getElementById("track").style.transform = `translateX(-${i * 100}%)`;
	document.getElementById("progress-fill").style.width = `${((i + 1) / total) * 100}%`;

	const counter = document.getElementById("counter");
	if (slide && slide.kind === "question") {
		const sectionTitle = escapeHtml(l(slide.section.title));
		counter.innerHTML = `<span class="counter-section">${sectionTitle} · ${slide.sectionIndex} / ${slide.sectionTotal}</span><span class="counter-sep">·</span><span class="counter-global">${t.counter(i + 1, total)}</span>`;
	} else {
		counter.textContent = t.counter(i + 1, total);
	}

	const prev = document.getElementById("prev-btn");
	const next = document.getElementById("next-btn");
	const skip = document.getElementById("skip-btn");
	prev.disabled = first;
	prev.textContent = t.prev;

	if (first) {
		next.textContent = t.start;
	} else if (last) {
		next.textContent = t.finish;
	} else {
		next.textContent = t.next;
	}

	const isQuestion = slide && slide.kind === "question";
	skip.hidden = !isQuestion;
	skip.textContent = t.skip;

	writeHash();
	markActiveSlide();
}

function markActiveSlide() {
	const slides = document.querySelectorAll(".slide");
	for (const el of slides) el.classList.remove("is-active");
	slides[state.index]?.classList.add("is-active");
}

function updateLocaleButtons() {
	for (const btn of document.querySelectorAll(".locale-toggle button")) {
		const pressed = btn.dataset.locale === state.locale;
		btn.setAttribute("aria-pressed", String(pressed));
	}
}

function go(delta) {
	const next = state.index + delta;
	if (next < 0 || next >= state.slides.length) return;
	state.index = next;
	updateNav();
}

function readHashIndex() {
	const raw = window.location.hash.slice(1);
	const n = Number.parseInt(raw, 10);
	if (!Number.isFinite(n)) return 0;
	const idx = n - 1;
	if (idx < 0 || idx >= state.slides.length) return 0;
	return idx;
}

function writeHash() {
	const next = `#${state.index + 1}`;
	if (window.location.hash !== next) {
		history.replaceState(null, "", next);
	}
}

function onHashChange() {
	const next = readHashIndex();
	if (next !== state.index) {
		state.index = next;
		updateNav();
	}
}

function attachSwipe() {
	const stage = document.querySelector(".stage");
	if (!stage) return;
	const THRESHOLD_X = 60;
	const MAX_Y = 80;
	const MAX_MS = 600;
	let start = null;

	stage.addEventListener("pointerdown", (e) => {
		if (e.pointerType === "mouse" && e.button !== 0) return;
		if (e.target.closest("input, textarea")) return;
		start = { x: e.clientX, y: e.clientY, t: performance.now() };
	});

	stage.addEventListener("pointerup", (e) => {
		if (!start) return;
		const dx = e.clientX - start.x;
		const dy = e.clientY - start.y;
		const dt = performance.now() - start.t;
		start = null;
		if (dt > MAX_MS) return;
		if (Math.abs(dy) > MAX_Y) return;
		if (Math.abs(dx) < THRESHOLD_X) return;
		go(dx < 0 ? 1 : -1);
	});

	stage.addEventListener("pointercancel", () => {
		start = null;
	});
}

function setLocale(locale) {
	if (!SUPPORTED_LOCALES.includes(locale) || locale === state.locale) return;
	state.locale = locale;
	saveLocale(locale);
	render();
}

function attachEvents() {
	document.getElementById("prev-btn").addEventListener("click", () => go(-1));
	document.getElementById("next-btn").addEventListener("click", () => {
		if (state.index === state.slides.length - 1) {
			state.index = 0;
			updateNav();
			return;
		}
		go(1);
	});
	document.getElementById("skip-btn").addEventListener("click", () => go(1));

	for (const btn of document.querySelectorAll(".locale-toggle button")) {
		btn.addEventListener("click", () => setLocale(btn.dataset.locale));
	}

	document.addEventListener("keydown", (e) => {
		if (e.target.matches("input, textarea")) {
			if (e.key === "Escape") e.target.blur();
			return;
		}
		if (e.key === "ArrowRight" || e.key === " ") {
			e.preventDefault();
			go(1);
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			go(-1);
		} else if (e.key === "Escape") {
			if (state.index !== 0) {
				e.preventDefault();
				state.index = 0;
				updateNav();
			}
		}
	});

	window.addEventListener("hashchange", onHashChange);
	attachSwipe();
}

state.slides = buildSlides();
state.index = readHashIndex();
render();
attachEvents();

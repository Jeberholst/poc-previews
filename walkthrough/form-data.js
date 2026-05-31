// Sample intake-form data for the walkthrough PoC.
// Subset of cms/server/src/services/forms/seed-templates/customer-intake-discovery.ts
// — only sections 1 (triage) and 2 (whyAndGoals) are included so the PoC stays small
// while still exercising radio / radio-with-follow-up / longText / checkbox field types.

export const form = {
	id: "customer-intake-discovery",
	title: {
		sv: "Kundenkät — Upptäckt & Strategi",
		en: "Customer Intake — Discovery & Strategy",
	},
	description: {
		sv: "Strategisk upptäcktsfas: varför, mål, målgrupp, budget och ramar. Vi går igenom detta tillsammans — det tar ca 10 minuter.",
		en: "Strategic discovery phase: why, goals, audience, budget, and constraints. We go through this together — takes about 10 minutes.",
	},
	intro: {
		sv: "Detta är första delen av tre. Vi kör igenom det tillsammans — hoppa över det som inte är klart, vi fyller i resten senare.",
		en: "This is part one of three. We'll go through it together — skip anything that isn't clear yet; we can fill in the rest later.",
	},
	sections: [
		{
			key: "triage",
			number: 1,
			title: { sv: "Förhandskoll", en: "Triage" },
			purpose: {
				sv: "Vad har ni redan, vad behöver ni hjälp med",
				en: "What you already have, what you need help with",
			},
			time: { sv: "~2 min", en: "~2 min" },
			intro: {
				sv: "Snabb genomgång så vi vet vad de senare faserna behöver fokusera på.",
				en: "Quick pass so the later phases know where to focus.",
			},
			fieldKeys: ["has_socials", "has_copy", "has_photos"],
		},
		{
			key: "whyAndGoals",
			number: 2,
			title: { sv: "Varför & Mål", en: "Why & Goals" },
			purpose: {
				sv: "Varför just nu, vad ska sajten åstadkomma",
				en: "Why now, what the site should achieve",
			},
			time: { sv: "~3 min", en: "~3 min" },
			intro: {
				sv: "Vad ska den nya sajten lyckas med?",
				en: "What should the new site achieve?",
			},
			fieldKeys: ["why_now", "primary_goal", "secondary_goals"],
		},
	],
	fields: [
		{
			key: "has_socials",
			type: "radio",
			label: {
				sv: "Har ni sociala kanaler ni vill länka från sajten?",
				en: "Do you have social channels you want linked from the site?",
			},
			help: {
				sv: "Bekräftas senare i sajt-enkäten med faktiska handles.",
				en: "Confirmed later in the site questionnaire with actual handles.",
			},
			options: [
				{
					value: "yes_active",
					label: { sv: "Ja, aktiva kanaler", en: "Yes, active channels" },
				},
				{
					value: "yes_inactive",
					label: {
						sv: "Ja, men inaktiva — fundera om vi ska länka",
						en: "Yes, but inactive — unsure if we should link",
					},
					input: {
						type: "longText",
						placeholder: {
							sv: "Vilka kanaler, status, varför inaktiva?",
							en: "Which channels, status, why inactive?",
						},
					},
				},
				{
					value: "no",
					label: {
						sv: "Nej / vill inte länka från sajten",
						en: "No / don't want to link from the site",
					},
				},
			],
		},
		{
			key: "has_copy",
			type: "radio",
			label: {
				sv: "Finns färdiga texter att utgå från?",
				en: "Do you have copy ready to use?",
			},
			options: [
				{
					value: "yes_ready",
					label: { sv: "Ja, klara texter", en: "Yes, finished copy" },
				},
				{
					value: "partial",
					label: {
						sv: "Delvis — utkast / gammal sajt",
						en: "Partial — drafts / old site",
					},
					input: {
						type: "longText",
						placeholder: {
							sv: "Vad finns och i vilket skick?",
							en: "What exists and in what state?",
						},
					},
				},
				{
					value: "no",
					label: {
						sv: "Nej, vi behöver hjälp med texter",
						en: "No, we need copy help",
					},
				},
			],
		},
		{
			key: "has_photos",
			type: "radio",
			label: {
				sv: "Har ni användbart bildmaterial?",
				en: "Do you have usable photography?",
			},
			options: [
				{
					value: "yes_pro",
					label: { sv: "Ja, professionella bilder", en: "Yes, professional photos" },
				},
				{
					value: "yes_amateur",
					label: {
						sv: "Ja, men amatörbilder / mobilbilder",
						en: "Yes, but amateur / phone photos",
					},
				},
				{
					value: "no_need_shoot",
					label: {
						sv: "Nej, behöver bokad fotografering eller stockbilder",
						en: "No — need photoshoot or stock",
					},
				},
			],
		},
		{
			key: "why_now",
			type: "longText",
			label: {
				sv: "Varför behöver ni en ny hemsida just nu?",
				en: "Why a new website right now?",
			},
			help: {
				sv: "Vad har förändrats — internt eller externt — som gör detta brådskande?",
				en: "What has changed — internally or externally — that makes this urgent?",
			},
		},
		{
			key: "primary_goal",
			type: "radio",
			label: {
				sv: "Vad är det primära målet med den nya sidan?",
				en: "Primary goal of the new site?",
			},
			help: {
				sv: "Välj det viktigaste. Något måste prioriteras.",
				en: "Pick the single most important.",
			},
			options: [
				{ value: "leads", label: { sv: "Generera leads / förfrågningar", en: "Generate leads / inquiries" } },
				{ value: "ecommerce", label: { sv: "Sälja produkter direkt (e-handel)", en: "Sell products directly (e-commerce)" } },
				{ value: "booking", label: { sv: "Boka tjänster / tidsbokning", en: "Book services / appointments" } },
				{ value: "brand", label: { sv: "Bygga varumärke och trovärdighet", en: "Build brand and credibility" } },
				{ value: "educate", label: { sv: "Utbilda / informera marknaden", en: "Educate / inform the market" } },
				{ value: "recruit", label: { sv: "Rekrytera personal", en: "Recruit staff" } },
				{ value: "support", label: { sv: "Stötta befintliga kunder", en: "Support existing customers" } },
				{
					value: "other",
					label: { sv: "Annat:", en: "Other:" },
					input: { type: "text" },
				},
			],
		},
		{
			key: "secondary_goals",
			type: "checkbox",
			label: {
				sv: "Sekundära mål (om några)",
				en: "Secondary goals (if any)",
			},
			options: [
				{ value: "leads", label: { sv: "Generera leads / förfrågningar", en: "Generate leads / inquiries" } },
				{ value: "ecommerce", label: { sv: "Sälja produkter direkt", en: "Sell products directly" } },
				{ value: "booking", label: { sv: "Boka tjänster", en: "Book services" } },
				{ value: "brand", label: { sv: "Bygga varumärke", en: "Build brand" } },
				{ value: "educate", label: { sv: "Utbilda / informera", en: "Educate / inform" } },
				{ value: "recruit", label: { sv: "Rekrytera", en: "Recruit" } },
				{ value: "support", label: { sv: "Stötta befintliga kunder", en: "Support existing customers" } },
				{
					value: "other",
					label: { sv: "Annat:", en: "Other:" },
					input: { type: "text" },
				},
			],
		},
	],
};

import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowUpRight, Check, Download, Link2, Printer } from "lucide-react";
import { PROFILE } from "@/data/site";
import { useLang } from "@/i18n";
import { Reveal } from "@/components/deco";
import { IllustratedHeading, Flourish } from "@/components/Illustrations";

const COPY = {
    fr: {
        kicker: "Pourquoi moi",
        title: (c) => (c ? `Pourquoi moi, pour ${c} ?` : "Pourquoi moi ?"),
        hello: (c) => (c ? `Bonjour l'équipe ${c},` : "Bonjour,"),
        intro: (r) =>
            `Je m'appelle Clément Faillet-Turon, étudiant en 2e année de Bachelor Marketing Digital & E-commerce Management à Clermont SB. Je vous écris pour ${r || "un stage de 5 mois, du 1er avril au 30 août, puis une alternance pour ma 3e année"}. Plutôt qu'une lettre classique, voici trois raisons concrètes, illustrées par mes projets.`,
        reasons: [
            { title: "J'ai déjà fait tourner une boutique en ligne", text: "Avec Songes Câlins, ma boutique de veilleuses lancée en mai 2026, je gère tout : le site Shopify, l'identité de marque et l'acquisition (SEO, Google Ads, YouTube).", proof: "2 700 visites et 300 € de chiffre d'affaires sur les deux premiers mois.", to: "/projets/songes-calins" },
            { title: "Je crée du contenu qui se regarde", text: "La photo et la vidéo sont ma passion. Chez Inside Urban, j'ai réalisé les photos et vidéos Instagram de la boutique ; pour Côté Formations, nous avons tourné des Reels, des TikTok et des YouTube Shorts.", proof: "+200 % d'interactions par publication en moyenne chez Inside Urban ; 4 000 vues et 1er de la classe (17/20) pour Côté Formations.", to: "/projets/cote-formations" },
            { title: "Je décide avec des preuves", text: "Questionnaires, personas, budgets : avant de proposer une idée, je vérifie qu'elle tient. C'est la méthode de mes projets San Telmo, HOLY et Craft Farmacy.", proof: "124 réponses collectées pour l'étude UX San Telmo ; un budget de 501 000 CAD construit pour Craft Farmacy.", to: "/projets/san-telmo" },
        ],
        proofLabel: "La preuve",
        seeProject: "Voir le projet",
        whyYou: "Pourquoi vous",
        practical: "En pratique",
        practicalItems: ["Stage de 5 mois : du 1er avril au 30 août", "Puis une alternance pour ma 3e année", "Basé à Clermont-Ferrand, mobile dans les alentours, à Paris, Biarritz et Bordeaux. Permis B et véhiculé", "Anglais B2 · certifié HubSpot"],
        closing: "Je serais ravi d'en parler de vive voix, au moment qui vous arrange.",
        contact: "Me contacter",
        cv: "Télécharger mon CV",
        print: "Imprimer / PDF",
        edTitle: "Personnaliser cette page",
        edDesc: "Remplissez les champs pour adapter la page à une entreprise, puis copiez le lien et envoyez-le avec votre candidature. Rien n'est enregistré : tout tient dans le lien.",
        edCompany: "Entreprise",
        edRole: "Poste visé (facultatif)",
        edRolePh: "le stage de chargé de marketing digital",
        edWhy: "Pourquoi cette entreprise (facultatif)",
        edWhyPh: "Ce qui vous attire chez elle : ses projets, sa façon de travailler…",
        edLang: "Langue du lien",
        preview: "Voir l'aperçu",
        copy: "Copier le lien",
        copied: "Lien copié ! Collez-le dans votre e-mail de candidature.",
        back: "Modifier",
    },
    en: {
        kicker: "Why me",
        title: (c) => (c ? `Why me, for ${c}?` : "Why me?"),
        hello: (c) => (c ? `Hello ${c} team,` : "Hello,"),
        intro: (r) =>
            `My name is Clément Faillet-Turon, a second-year Bachelor student in Digital Marketing & E-commerce Management at Clermont SB. I'm writing to you about ${r || "a 5-month internship, from April 1 to August 30, followed by a work-study placement for my third year"}. Instead of a classic letter, here are three concrete reasons, illustrated by my work.`,
        reasons: [
            { title: "I've already run an online store", text: "With Songes Câlins, the night-light store I launched in May 2026, I handle everything: the Shopify site, the brand identity and acquisition (SEO, Google Ads, YouTube).", proof: "2,700 visits and €300 in revenue over the first two months.", to: "/projets/songes-calins" },
            { title: "I create content people actually watch", text: "Photo and video are my passion. At Inside Urban, I made the shop's Instagram photos and videos; for Côté Formations, we shot Reels, TikToks and YouTube Shorts.", proof: "+200% average interactions per post at Inside Urban; 4,000 views and 1st in the class (17/20) for Côté Formations.", to: "/projets/cote-formations" },
            { title: "I decide based on evidence", text: "Surveys, personas, budgets: before pitching an idea, I check that it holds up. That's the method behind my San Telmo, HOLY and Craft Farmacy projects.", proof: "124 survey answers collected for the San Telmo UX study; a CAD 501,000 budget built for Craft Farmacy.", to: "/projets/san-telmo" },
        ],
        proofLabel: "The proof",
        seeProject: "See the project",
        whyYou: "Why you",
        practical: "In practice",
        practicalItems: ["5-month internship: April 1 to August 30", "Then a work-study placement for my third year", "Based in Clermont-Ferrand, open to the surrounding area, Paris, Biarritz and Bordeaux. Driving licence and own car", "English B2 · HubSpot certified"],
        closing: "I'd be glad to talk it over in person, whenever suits you.",
        contact: "Get in touch",
        cv: "Download my CV",
        print: "Print / PDF",
        edTitle: "Customise this page",
        edDesc: "Fill in the fields to tailor the page to a company, then copy the link and send it with your application. Nothing is stored: it all lives in the link.",
        edCompany: "Company",
        edRole: "Target role (optional)",
        edRolePh: "the digital marketing internship",
        edWhy: "Why this company (optional)",
        edWhyPh: "What draws you to them: their projects, how they work…",
        edLang: "Link language",
        preview: "Preview",
        copy: "Copy link",
        copied: "Link copied! Paste it into your application email.",
        back: "Edit",
    },
};

const clean = (v, max) => (v || "").trim().slice(0, max);

function Editor({ c, initial, onPreview }) {
    const [f, setF] = useState(initial);
    const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
    const link = () => {
        const q = new URLSearchParams();
        if (f.entreprise.trim()) q.set("entreprise", clean(f.entreprise, 80));
        if (f.poste.trim()) q.set("poste", clean(f.poste, 140));
        if (f.mot.trim()) q.set("mot", clean(f.mot, 900));
        q.set("lang", f.lang);
        return `${window.location.origin}/pourquoi-moi?${q.toString()}`;
    };
    const copy = async () => {
        const url = link();
        try {
            await navigator.clipboard.writeText(url);
        } catch (e) {
            window.prompt("", url);
        }
        toast.success(c.copied);
    };
    const field = "mt-2 w-full rounded-2xl border border-ivory-border bg-ivory px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-smoke/50 focus:border-blush";
    return (
        <div data-testid="whyme-editor" className="print:hidden mt-20 rounded-[2rem] border-2 border-dashed border-blush/50 bg-ivory-light p-6 sm:p-10">
            <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{c.edTitle}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-smoke">{c.edDesc}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{c.edCompany}</span>
                    <input data-testid="whyme-company-input" value={f.entreprise} onChange={set("entreprise")} maxLength={80} placeholder="Agence Exemple" className={field} />
                </label>
                <label className="block">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{c.edRole}</span>
                    <input data-testid="whyme-role-input" value={f.poste} onChange={set("poste")} maxLength={140} placeholder={c.edRolePh} className={field} />
                </label>
            </div>
            <label className="mt-5 block">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{c.edWhy}</span>
                <textarea data-testid="whyme-why-input" value={f.mot} onChange={set("mot")} maxLength={900} rows={4} placeholder={c.edWhyPh} className={`${field} resize-none`} />
            </label>
            <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{c.edLang}</span>
                {["fr", "en"].map((l) => (
                    <button key={l} data-testid={`whyme-lang-${l}`} onClick={() => setF((x) => ({ ...x, lang: l }))} className={`rounded-full border px-4 py-1.5 text-xs font-bold uppercase ${f.lang === l ? "border-wine bg-wine text-bone" : "border-ivory-border text-smoke"}`}>
                        {l}
                    </button>
                ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
                <button data-testid="whyme-preview-button" onClick={() => onPreview(f)} className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-bold text-bone transition-all duration-300 hover:scale-[1.03]">
                    {c.preview} <ArrowUpRight size={15} />
                </button>
                <button data-testid="whyme-copy-link-button" onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-wine/20 px-6 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush">
                    <Link2 size={15} /> {c.copy}
                </button>
            </div>
        </div>
    );
}

export default function WhyMe() {
    const [params, setParams] = useSearchParams();
    const { lang, setLang } = useLang();
    const c = COPY[lang] || COPY.fr;
    const company = clean(params.get("entreprise"), 80);
    const role = clean(params.get("poste"), 140);
    const why = clean(params.get("mot"), 900);
    const editing = !company || params.get("edit") === "1";

    useEffect(() => {
        const l = params.get("lang");
        if ((l === "fr" || l === "en") && l !== lang) setLang(l);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const preview = (f) => {
        const q = { lang: f.lang, edit: "1" };
        if (f.entreprise.trim()) q.entreprise = clean(f.entreprise, 80);
        if (f.poste.trim()) q.poste = clean(f.poste, 140);
        if (f.mot.trim()) q.mot = clean(f.mot, 900);
        setParams(q);
        if (f.lang !== lang) setLang(f.lang);
        window.scrollTo(0, 0);
    };

    return (
        <div data-testid="page-why-me" className="px-5 pb-24 pt-32 sm:px-8 lg:pt-40 print:pt-6">
            <div className="mx-auto max-w-4xl">
                <Reveal>
                    <IllustratedHeading motif="star">
                        <p className="inline-flex items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                            <Flourish size={12} className="text-blush" /> {c.kicker}
                        </p>
                        <h1 data-testid="whyme-title" className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink [overflow-wrap:anywhere] sm:text-5xl">
                            {c.title(company)}
                        </h1>
                        <p className="mt-8 font-serif text-xl italic leading-relaxed text-ink">{c.hello(company)}</p>
                        <p data-testid="whyme-intro" className="mt-4 text-base leading-relaxed text-smoke sm:text-lg">{c.intro(role)}</p>
                    </IllustratedHeading>
                </Reveal>

                <div className="mt-12 space-y-5">
                    {c.reasons.map((r, i) => (
                        <Reveal key={r.title} delay={i * 0.08}>
                            <div className="grid gap-5 rounded-3xl border border-ivory-border bg-ivory-light p-6 sm:grid-cols-[64px_1fr] sm:p-8 print:break-inside-avoid">
                                <span className="font-display text-4xl font-extrabold leading-none text-blush">0{i + 1}</span>
                                <div>
                                    <h2 className="font-display text-xl font-bold leading-snug text-ink">{r.title}</h2>
                                    <p className="mt-2 text-sm leading-relaxed text-smoke sm:text-base">{r.text}</p>
                                    <p className="mt-4 rounded-2xl bg-blush-soft px-4 py-3 text-sm leading-relaxed text-ink">
                                        <span className="mr-2 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">{c.proofLabel}</span>
                                        {r.proof}
                                    </p>
                                    <Link to={r.to} className="print:hidden link-underline mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent">
                                        {c.seeProject} <ArrowUpRight size={14} />
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {why && (
                    <Reveal className="mt-10">
                        <div data-testid="whyme-why-you" className="rounded-3xl bg-ivory-card p-8">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blush">{c.whyYou}</p>
                            <p className="mt-3 whitespace-pre-line font-serif text-lg italic leading-relaxed text-ink">{why}</p>
                        </div>
                    </Reveal>
                )}

                <Reveal className="mt-10">
                    <div className="rounded-3xl border border-blush/30 p-8">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blush">{c.practical}</p>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {c.practicalItems.map((x) => (
                                <li key={x} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blush-soft text-accent">
                                        <Check size={12} />
                                    </span>
                                    {x}
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>

                <Reveal className="mt-10">
                    <p className="text-base leading-relaxed text-smoke">{c.closing}</p>
                    <p className="mt-4 font-serif text-2xl italic text-ink">Clément Faillet-Turon</p>
                    <p className="mt-1 text-sm text-smoke">
                        {PROFILE.contact.email} · {PROFILE.contact.phone}
                    </p>
                    <div className="print:hidden mt-8 flex flex-wrap gap-3">
                        <Link to="/contact" data-testid="whyme-contact-button" className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-bold text-bone transition-all duration-300 hover:scale-[1.03]">
                            {c.contact} <ArrowUpRight size={15} />
                        </Link>
                        <a href={PROFILE.cvUrl} target="_blank" rel="noreferrer" data-testid="whyme-cv-button" className="inline-flex items-center gap-2 rounded-full border border-wine/20 px-6 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush">
                            <Download size={15} /> {c.cv}
                        </a>
                        <button onClick={() => window.print()} data-testid="whyme-print-button" className="inline-flex items-center gap-2 rounded-full border border-wine/20 px-6 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush">
                            <Printer size={15} /> {c.print}
                        </button>
                    </div>
                </Reveal>

                {editing && <Editor c={c} initial={{ entreprise: company, poste: role, mot: why, lang }} onPreview={preview} />}
            </div>
        </div>
    );
}

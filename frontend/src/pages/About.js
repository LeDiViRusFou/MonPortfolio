import { Link } from "react-router-dom";
import { t } from "@/i18n";
import { Download, ArrowUpRight, Check } from "lucide-react";
import { PROFILE } from "@/data/site";
import { Reveal, SectionHead, Sticker } from "@/components/deco";
import { Illustration, Flourish } from "@/components/Illustrations";

const PILLARS = [
    {
        title: "Curieux avant tout",
        desc: "Je préfère tester, regarder ce que disent les chiffres, et refaire mieux la fois d'après.",
    },
    {
        title: "Le détail qui fait sourire",
        desc: "Un bon visuel ou un mot juste valent mieux qu'un long discours. C'est ce qui reste.",
    },
    {
        title: "Les choses simples, bien faites",
        desc: "Des sites clairs, des messages honnêtes, des prix affichés sans surprise.",
    },
];

export default function About() {
    return (
        <div data-testid="page-about" className="px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
            <div className="mx-auto max-w-6xl">
                <div className="grid items-start gap-14 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <Reveal>
                            <p className="inline-flex items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                                <Flourish size={12} className="text-blush" /> {t("À propos")}
                            </p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                                {t("Bonjour, moi c'est")} <span className="font-serif italic font-semibold tracking-normal pr-[0.08em]">Clément</span>.
                            </h1>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <div className="mt-6 space-y-4 text-base leading-relaxed text-smoke sm:text-lg">
                                {PROFILE.about.map((para, i) => (
                                    <p key={i}>{para}</p>
                                ))}
                            </div>
                        </Reveal>
                        <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-4">
                            <a
                                href={PROFILE.cvUrl}
                                download
                                data-testid="about-cv-download"
                                className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-bold text-bone transition-all duration-300 hover:scale-[1.03] hover:bg-wine-hover"
                            >
                                <Download size={15} /> {t("Télécharger mon CV")}
                            </a>
                            <Link
                                to="/contact"
                                data-testid="about-link-contact"
                                className="inline-flex items-center gap-2 rounded-full border border-wine/20 px-6 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush"
                            >
                                {t("Me contacter")} <ArrowUpRight size={15} />
                            </Link>
                        </Reveal>
                    </div>
                    <div className="relative lg:col-span-5">
                        <Reveal delay={0.2}>
                            <div className="img-frame relative overflow-hidden rounded-[2rem]">
                                <img
                                    src="/images/crea/moi-fleurs.png"
                                    alt="Clément devant une porte rouge, entouré de fleurs illustrées"
                                    className="h-auto w-full"
                                />
                            </div>
                            <Illustration motif="flower" className="absolute -bottom-5 -left-3 w-24 -rotate-12 sm:w-32" />
                            <div className="absolute -top-3 right-6">
                                <Sticker rotate="4deg">
                                    <Flourish size={13} className="text-blush" /> {t("Moi, fleurs")}
                                </Sticker>
                            </div>
                        </Reveal>
                    </div>
                </div>

                <div className="mt-24 grid gap-6 md:grid-cols-3">
                    {PILLARS.map((p, i) => (
                        <Reveal key={p.title} delay={i * 0.1} className="h-full">
                            <div className="h-full rounded-3xl border border-ivory-border bg-ivory-card p-8">
                                <span className="grid h-10 w-10 place-items-center rounded-full bg-blush-soft text-accent">
                                    <Check size={16} />
                                </span>
                                <h3 className="mt-5 font-display text-xl font-bold text-ink">{t(p.title)}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-smoke">{t(p.desc)}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <div className="mt-24 grid gap-12 lg:grid-cols-12" data-testid="about-timeline">
                    <div className="lg:col-span-4">
                        <SectionHead kicker={t("Parcours")} title={t("D'où je viens, où je vais.")}>
                            {t("Expériences, formation et séjours à l'international.")}
                        </SectionHead>
                    </div>
                    <ol className="space-y-4 lg:col-span-8">
                        {PROFILE.timeline.map((e, i) => (
                            <Reveal key={e.what} delay={i * 0.05}>
                                <li className="grid gap-2 rounded-2xl border border-ivory-border bg-ivory-light p-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-blush">{e.when}</span>
                                    <span>
                                        <span className="block font-display text-base font-bold leading-snug text-ink">{e.what}</span>
                                        <span className="mt-1 block text-sm leading-relaxed text-smoke">{e.where}</span>
                                    </span>
                                </li>
                            </Reveal>
                        ))}
                    </ol>
                </div>

                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {PROFILE.extras.map((x) => (
                        <div key={x.label} className="rounded-2xl border border-blush/30 bg-blush-soft p-5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{x.label}</p>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink">{x.value}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-20 grid gap-10 rounded-[2.5rem] border border-ivory-border bg-ivory-light p-8 sm:p-12 lg:grid-cols-2">
                    <div>
                        <SectionHead kicker={t("Au quotidien")} title={t("Mes outils de travail.")}>
                            {t("Ce que j'utilise sur mes projets, à l'école et sur Songes Câlins.")}
                        </SectionHead>
                        <div className="mt-7 flex flex-wrap gap-3">
                            {PROFILE.tools.map((t) => (
                                <span
                                    key={t}
                                    className="rounded-full border border-blush/40 bg-blush-soft px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-accent"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <SectionHead kicker={t("En bref")} title={t("Ce que vous trouverez chez moi.")}>
                            {t("Un étudiant qui a déjà géré une boutique en entier, une bouille d'idées, et l'envie d'apprendre vite auprès d'une équipe qui fait bien les choses.")}
                        </SectionHead>
                    </div>
                </div>
            </div>
        </div>
    );
}

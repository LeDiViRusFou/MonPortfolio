import { Link, useParams, Navigate } from "react-router-dom";
import { t } from "@/i18n";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/data/site";
import { Reveal } from "@/components/deco";
import { IllustratedHeading, Flourish } from "@/components/Illustrations";
import VideoFeature from "@/components/VideoFeature";

const PROJECT_MOTIFS = {
    "songes-calins": "flower",
    "cote-formations": "camera",
    "san-telmo": "heart",
    "zesthetic": "flower",
};

export default function ProjectDetail() {
    const { slug } = useParams();
    const idx = PROJECTS.findIndex((p) => p.slug === slug);
    if (idx === -1) return <Navigate to="/projets" replace />;
    const p = PROJECTS[idx];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    return (
        <div data-testid="project-detail" className="px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
            <div className="mx-auto max-w-5xl">
                <Reveal>
                    <IllustratedHeading motif={PROJECT_MOTIFS[p.slug] ?? "star"}>
                        <Link
                            to="/projets"
                            data-testid="project-back-link"
                            className="inline-flex items-center gap-2 text-sm font-bold text-smoke transition-colors hover:text-accent"
                        >
                            <ArrowLeft size={15} /> {t("Tous les projets")}
                        </Link>
                        <p className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                            <Flourish size={13} className="text-blush" /> {p.kicker}
                        </p>
                        <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                            {p.title}
                        </h1>
                        <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-smoke sm:text-xl">{p.tagline}</p>
                    </IllustratedHeading>
                </Reveal>

                <Reveal delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-3">
                    {p.meta.map((m) => (
                        <div key={m.label} className="rounded-2xl border border-ivory-border bg-ivory-light p-5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blush">{m.label}</p>
                            <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">{m.value}</p>
                        </div>
                    ))}
                </Reveal>

                {p.cover && (
                    <Reveal delay={0.15} className="mt-12">
                        <div className="img-frame overflow-hidden rounded-[2rem]">
                            <img src={p.cover} alt={p.title} className="h-auto w-full" />
                        </div>
                    </Reveal>
                )}

                <div className="mt-14 grid gap-14 lg:grid-cols-12">
                    <div className="space-y-10 lg:col-span-7">
                        <Reveal>
                            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{t("Le projet")}</h2>
                            <div className="mt-4 space-y-4 text-base leading-relaxed text-smoke">
                                {p.intro.map((para, i) => (
                                    <p key={i}>{para}</p>
                                ))}
                            </div>
                        </Reveal>

                        <Reveal>
                            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{p.doing.title}</h2>
                            <ul className="mt-5 space-y-4">
                                {p.doing.items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-smoke">
                                        <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blush-soft text-accent">
                                            <Check size={12} />
                                        </span>
                                        {t(item)}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>

                        {p.facts.length > 0 && (
                            <Reveal>
                                <div data-testid="project-facts" className="flex flex-wrap gap-4">
                                    {p.facts.map((f) => (
                                        <div key={f.label} className="min-w-[150px] flex-1 basis-[180px] rounded-2xl border border-blush/30 bg-blush-soft p-5">
                                            <p className="font-display text-xl font-extrabold leading-tight text-accent [overflow-wrap:anywhere] sm:text-2xl">{f.value}</p>
                                            <p className="mt-1 text-xs leading-snug text-smoke">{f.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </Reveal>
                        )}

                        {p.learnings && (
                            <Reveal>
                                <div className="rounded-3xl bg-ivory-card p-8">
                                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blush">{t("Ce que j'en retiens")}</p>
                                    <p className="mt-3 font-serif text-lg italic leading-relaxed text-ink">{p.learnings}</p>
                                </div>
                            </Reveal>
                        )}

                        {p.links.length > 0 && (
                            <Reveal className="flex flex-wrap gap-4">
                                {p.links.map((l) => (
                                    <a
                                        key={l.url}
                                        href={l.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        data-testid={`project-link-${l.label.slice(0, 20).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                        className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-bold text-bone transition-all duration-300 hover:scale-[1.03] hover:bg-wine-hover"
                                    >
                                        {t(l.label)} {l.url.includes("drive.google") ? <ExternalLink size={14} /> : <ArrowUpRight size={15} />}
                                    </a>
                                ))}
                            </Reveal>
                        )}

                        {p.placeholderNote && (
                            <Reveal>
                                <div className="rounded-2xl border-2 border-dashed border-blush/50 bg-ivory-light p-6 text-sm italic text-smoke">
                                    {p.placeholderNote}
                                </div>
                            </Reveal>
                        )}
                    </div>

                    {p.images.length > 0 && (
                        <div className="lg:col-span-5" data-testid="project-gallery">
                            <div className={`grid gap-5 ${p.images.length > 4 ? "grid-cols-2" : "grid-cols-1"}`}>
                                {p.images.map((img) => (
                                    <Reveal key={img.src + img.alt}>
                                        <div className="img-frame overflow-hidden rounded-2xl">
                                            <img src={img.src} alt={img.alt} loading="lazy" className="h-auto w-full" />
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {p.quote && (
                    <Reveal className="mt-16">
                        <figure data-testid="project-quote" className="relative overflow-hidden rounded-[2rem] bg-wine p-8 text-bone sm:p-12">
                            <Flourish size={24} className="absolute right-8 top-8 text-blush-light" />
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blush-light">{t("Ils en parlent")}</p>
                            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-bone/80">{p.quote.context}</p>
                            <blockquote className="mt-6 font-serif text-xl italic leading-relaxed sm:text-2xl" lang="en">
                                « {p.quote.text} »
                            </blockquote>
                            {p.quote.translation && <p className="mt-4 text-sm leading-relaxed text-bone/70">{p.quote.translation}</p>}
                            <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-blush/30 pt-6">
                                <span>
                                    <span className="block font-display text-base font-bold">{p.quote.author}</span>
                                    <span className="block text-xs text-bone/70">{p.quote.role} · {p.quote.date}</span>
                                </span>
                                <a href={p.quote.url} target="_blank" rel="noreferrer" data-testid="project-quote-link" className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-sm font-bold text-accent transition-transform duration-300 hover:scale-[1.03]">
                                    {p.quote.cta} <ArrowUpRight size={15} />
                                </a>
                            </figcaption>
                        </figure>
                    </Reveal>
                )}

                {p.slug === "cote-formations" && (
                    <div className="mt-16">
                        <VideoFeature />
                    </div>
                )}

                <Reveal className="mt-20">
                    <Link
                        to={`/projets/${next.slug}`}
                        data-testid="project-next"
                        className="group flex items-center justify-between gap-6 rounded-3xl border border-ivory-border bg-ivory-light p-8 transition-all duration-300 hover:border-blush"
                    >
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blush">{t("Projet suivant")}</p>
                            <p className="mt-2 font-display text-2xl font-bold text-ink transition-colors group-hover:text-accent">
                                {next.title}
                            </p>
                        </div>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-wine text-bone transition-transform duration-300 group-hover:translate-x-1">
                            <ArrowUpRight size={18} />
                        </span>
                    </Link>
                </Reveal>
            </div>
        </div>
    );
}

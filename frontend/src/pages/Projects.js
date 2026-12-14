import { useState } from "react";
import { t } from "@/i18n";
import { PROJECTS, PROJECT_FILTERS, PROJECT_CATEGORY_KEY } from "@/data/site";
import { Reveal } from "@/components/deco";
import { IllustratedHeading, Flourish } from "@/components/Illustrations";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
    const [filter, setFilter] = useState("tous");
    const visible = PROJECTS.filter((p) => filter === "tous" || PROJECT_CATEGORY_KEY[p.slug] === filter);

    return (
        <div data-testid="page-projects" className="px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <IllustratedHeading motif="star">
                        <p className="inline-flex items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                            <Flourish size={12} className="text-blush" /> {t("Projets")}
                        </p>
                        <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                            {t("Des projets d'école, un projet à moi,")} <span className="font-serif italic font-semibold tracking-normal pr-[0.08em]">{t("et beaucoup d'apprentissages")}</span>.
                        </h1>
                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-smoke">
                            {t("Chaque étude de cas raconte ce que j'ai fait, avec qui, et ce que j'en ai retenu. Pas de chiffres inventés : ce qui est écrit s'est vraiment passé.")}
                        </p>
                    </IllustratedHeading>
                </Reveal>

                <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-2.5">
                    {PROJECT_FILTERS.map((f) => {
                        const active = filter === f.key;
                        const count = f.key === "tous" ? PROJECTS.length : PROJECTS.filter((p) => PROJECT_CATEGORY_KEY[p.slug] === f.key).length;
                        return (
                            <button
                                key={f.key}
                                data-testid={`project-filter-${f.key}`}
                                onClick={() => setFilter(f.key)}
                                className={`rounded-full border px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                                    active
                                        ? "border-wine bg-wine text-bone"
                                        : "border-ivory-border bg-ivory-light text-smoke hover:border-blush hover:text-accent"
                                }`}
                            >
                                {f.label} <span className={active ? "text-blush-light" : "text-blush"}>({count})</span>
                            </button>
                        );
                    })}
                </Reveal>

                <div className="mt-14 grid gap-10 sm:grid-cols-2" data-testid="projects-grid">
                    {visible.map((p, i) => (
                        <Reveal key={p.slug} delay={(i % 2) * 0.1} className="h-full">
                            <ProjectCard p={p} testid={`project-card-${p.slug}`} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </div>
    );
}

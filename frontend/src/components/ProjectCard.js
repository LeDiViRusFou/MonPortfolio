import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const TONES = {
    wine: "bg-wine text-bone",
    blush: "bg-blush-light text-accent",
    cream: "bg-ivory-card text-ink border border-ivory-border",
};

export default function ProjectCard({ p, testid }) {
    return (
        <Link to={`/projets/${p.slug}`} data-testid={testid || `project-card-${p.slug}`} className="group block">
            <div className="img-frame relative aspect-[4/5] overflow-hidden rounded-3xl">
                {p.cover ? (
                    <img
                        src={p.cover}
                        alt={p.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                ) : (
                    <div className={`absolute inset-0 grid place-items-center p-6 ${TONES[p.tone] || TONES.cream}`}>
                        <div className="dotted-grid absolute inset-0 opacity-30" aria-hidden="true" />
                        <span className="relative text-center font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                            {p.short}
                        </span>
                    </div>
                )}
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">{p.kicker}</p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-ink transition-colors duration-300 group-hover:text-accent">
                        {p.title}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-smoke">{p.tagline}</p>
                </div>
                <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-blush/50 text-accent transition-all duration-300 group-hover:bg-wine group-hover:text-bone">
                    <ArrowUpRight size={16} />
                </span>
            </div>
        </Link>
    );
}

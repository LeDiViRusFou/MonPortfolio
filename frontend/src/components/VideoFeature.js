import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_VIDEO } from "@/data/site";
import { t } from "@/i18n";
import { Reveal } from "@/components/deco";
import { Flourish } from "@/components/Illustrations";

export default function VideoFeature({ showLink = false }) {
    const v = FEATURED_VIDEO;
    return (
        <Reveal>
            <div data-testid="video-feature" className="img-frame overflow-hidden rounded-[2rem] bg-ivory-light p-5 sm:p-8">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-wine-dark">
                    <iframe
                        data-testid="video-feature-player"
                        className="absolute inset-0 h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`}
                        title={v.title}
                        loading="lazy"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
                <div className="mt-7 grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                            <Flourish size={13} className="text-blush" /> {t("L'impact")}
                        </p>
                        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">{v.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-smoke">{v.text}</p>
                        {showLink && (
                            <Link
                                to="/projets/cote-formations"
                                data-testid="video-feature-case-link"
                                className="mt-5 inline-flex items-center gap-2 rounded-full border border-wine/20 px-5 py-2.5 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush"
                            >
                                {t("Lire l'étude de cas")} <ArrowUpRight size={15} />
                            </Link>
                        )}
                    </div>
                    <div className="grid grid-cols-2 gap-4 lg:col-span-7" data-testid="video-feature-impact">
                        {v.impact.map((m) => (
                            <div key={m.label} className="rounded-2xl border border-blush/30 bg-blush-soft p-5">
                                <p className="font-display text-2xl font-extrabold leading-tight text-accent sm:text-3xl">{m.value}</p>
                                <p className="mt-1.5 text-xs leading-relaxed text-smoke">{m.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Reveal>
    );
}

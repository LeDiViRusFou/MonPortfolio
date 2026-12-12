import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { FEATURED_VIDEO, VIDEOS } from "@/data/site";
import { t } from "@/i18n";

export default function VideoCarousel() {
    const track = useRef(null);
    const [playing, setPlaying] = useState(null);
    const items = [
        VIDEOS[0],
        { id: FEATURED_VIDEO.id, title: FEATURED_VIDEO.title, note: t("Reels, TikTok & YouTube Shorts — bootcamp Bachelor 1"), impact: FEATURED_VIDEO.impact },
        ...VIDEOS.slice(1),
    ];

    const step = (dir) => {
        const el = track.current;
        if (!el) return;
        const card = el.firstElementChild;
        const w = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
        const max = el.scrollWidth - el.clientWidth;
        let next = el.scrollLeft + dir * w;
        if (dir > 0 && el.scrollLeft >= max - 4) next = 0;
        if (dir < 0 && el.scrollLeft <= 4) next = max;
        el.scrollTo({ left: next, behavior: "smooth" });
    };

    return (
        <div data-testid="video-carousel">
            <div
                ref={track}
                data-lenis-prevent
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {items.map((v) => (
                    <article key={v.id} data-testid={`video-card-${v.id}`} className="w-[86%] shrink-0 snap-start sm:w-[58%] lg:w-[40%]">
                        <div className="img-frame relative aspect-video overflow-hidden rounded-2xl bg-wine-dark">
                            {playing === v.id ? (
                                <iframe
                                    className="absolute inset-0 h-full w-full"
                                    src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                                    title={v.title}
                                    allow="autoplay; encrypted-media; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : (
                                <button
                                    onClick={() => setPlaying(v.id)}
                                    data-testid={`video-play-${v.id}`}
                                    aria-label={`${t("Lire la vidéo")} — ${v.title}`}
                                    className="group absolute inset-0"
                                >
                                    <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt={v.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                                    <span className="absolute inset-0 grid place-items-center bg-wine-dark/25 transition-colors group-hover:bg-wine-dark/10">
                                        <span className="grid h-14 w-14 place-items-center rounded-full bg-ivory text-accent shadow-lg transition-transform duration-300 group-hover:scale-110">
                                            <Play size={20} className="ml-0.5" />
                                        </span>
                                    </span>
                                </button>
                            )}
                        </div>
                        <h3 className="mt-4 font-display text-base font-bold leading-snug text-ink sm:text-lg">{v.title}</h3>
                        <p className="mt-1 text-sm text-smoke">{v.note}</p>
                        {v.impact && (
                            <div className="mt-3 flex flex-wrap gap-2" data-testid="video-card-impact">
                                {v.impact.map((m) => (
                                    <span key={m.label} className="rounded-full border border-blush/40 bg-blush-soft px-3 py-1 text-xs text-smoke">
                                        <strong className="font-bold text-accent">{m.value}</strong> {m.label}
                                    </span>
                                ))}
                            </div>
                        )}
                    </article>
                ))}
            </div>
            <div className="mt-4 flex gap-3">
                {[
                    [-1, ChevronLeft, "Vidéo précédente", "video-carousel-prev"],
                    [1, ChevronRight, "Vidéo suivante", "video-carousel-next"],
                ].map(([dir, Icon, label, id]) => (
                    <button
                        key={id}
                        data-testid={id}
                        onClick={() => step(dir)}
                        aria-label={t(label)}
                        className="grid h-11 w-11 place-items-center rounded-full border border-blush/50 bg-ivory-light text-accent transition-all duration-300 hover:scale-105 hover:bg-wine hover:text-bone"
                    >
                        <Icon size={18} />
                    </button>
                ))}
            </div>
        </div>
    );
}

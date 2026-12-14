import { useState } from "react";
import { t } from "@/i18n";
import { X, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY_GROUPS, GALLERY_FILTERS, VIDEOS } from "@/data/site";
import { Reveal } from "@/components/deco";
import { IllustratedHeading, Flourish } from "@/components/Illustrations";
import VideoFeature from "@/components/VideoFeature";
import { PROFILE } from "@/data/site";

function Lightbox({ item, onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            data-testid="gallery-lightbox"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-wine-dark/90 p-5 backdrop-blur-sm"
        >
            <motion.div
                initial={{ scale: 0.94, y: 14 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 10 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] max-w-4xl"
            >
                <img src={item.src} alt={item.title} className="max-h-[82vh] w-auto max-w-full rounded-2xl object-contain" />
                <div className="mt-4 flex items-center justify-between">
                    <p className="font-display text-lg font-bold text-bone">{item.title}</p>
                    <button
                        onClick={onClose}
                        data-testid="gallery-lightbox-close"
                        aria-label="Fermer"
                        className="grid h-10 w-10 place-items-center rounded-full border border-blush/50 text-bone transition-colors hover:bg-blush hover:text-accent"
                    >
                        <X size={18} />
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function Gallery() {
    const [cat, setCat] = useState("tout");
    const [selected, setSelected] = useState(null);
    const groups = GALLERY_GROUPS.filter((g) => cat === "tout" || g.key === cat);

    return (
        <div data-testid="page-gallery" className="px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <IllustratedHeading motif="camera">
                        <p className="inline-flex items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                            <Flourish size={12} className="text-blush" /> {t("Galerie")}
                        </p>
                        <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                            {t("Mes visuels,")} <span className="font-serif italic font-semibold tracking-normal pr-[0.08em]">{t("sans filtre")}</span>.
                        </h1>
                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-smoke">
                            {t("Mes créations perso, les planches de mes projets d'école et des expérimentations. Songes Câlins a sa propre vitrine dans le site. Cliquez pour agrandir.")}
                        </p>
                    </IllustratedHeading>
                </Reveal>

                <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-2.5">
                    {GALLERY_FILTERS.map((c) => (
                        <button
                            key={c.key}
                            data-testid={`gallery-filter-${c.key}`}
                            onClick={() => setCat(c.key)}
                            className={`rounded-full border px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                                cat === c.key
                                    ? "border-wine bg-wine text-bone"
                                    : "border-ivory-border bg-ivory-light text-smoke hover:border-blush hover:text-accent"
                            }`}
                        >
                            {c.label}
                        </button>
                    ))}
                </Reveal>

                {groups.map((group, gi) => (
                    <section key={group.key} data-testid={`gallery-group-${group.key}`} className={gi === 0 ? "mt-14" : "mt-20"}>
                        <Reveal>
                            <div className="flex flex-wrap items-center gap-3">
                                <Flourish size={15} className="text-blush" />
                                <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{group.title}</h2>
                                <span className="rounded-full border border-blush/40 bg-blush-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                                    {group.items.length} {t("visuels")}
                                </span>
                            </div>
                            <p className="mt-2 text-sm text-smoke">{group.note}</p>
                            {group.key === "perso" && (
                                <a href={PROFILE.contact.instagram} target="_blank" rel="noreferrer" data-testid="gallery-instagram-link" className="mt-3 inline-flex items-center gap-2 rounded-full bg-wine px-4 py-2 text-xs font-bold text-bone transition-transform duration-300 hover:scale-[1.03]">
                                    Instagram {PROFILE.contact.instagramHandle}
                                </a>
                            )}
                        </Reveal>
                        <div className={`mt-7 gap-5 ${["holy", "san-telmo", "zesthetic"].includes(group.key) ? "columns-1 sm:columns-2" : "columns-2 md:columns-3"}`} data-testid={`gallery-grid-${group.key}`}>
                            {group.items.map((g, i) => (
                                <Reveal key={g.src} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
                                    <button
                                        data-testid={`gallery-item-${g.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                                        onClick={() => setSelected(g)}
                                        className="group relative block w-full overflow-hidden rounded-2xl text-left"
                                    >
                                        <img src={g.src} alt={g.title} loading="lazy" className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                                        <span className="absolute inset-x-0 bottom-0 translate-y-2 rounded-b-2xl bg-gradient-to-t from-wine-dark/80 to-transparent p-4 text-xs font-bold uppercase tracking-[0.12em] text-bone opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                            {g.title}
                                        </span>
                                    </button>
                                </Reveal>
                            ))}
                        </div>
                    </section>
                ))}

                <Reveal className="mt-24">
                    <div className="flex items-center gap-3">
                        <Flourish size={16} className="text-blush" />
                        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t("Côté vidéo")}</h2>
                    </div>
                    <p className="mt-3 max-w-2xl text-smoke">{t("Quelques vidéos tournées et montées dans le cadre de mes projets.")}</p>
                </Reveal>
                <div className="mt-8"><VideoFeature showLink /></div>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="gallery-videos">
                    {VIDEOS.map((v, i) => (
                        <Reveal key={v.id} delay={(i % 3) * 0.08}>
                            <a
                                href={`https://youtu.be/${v.id}`}
                                target="_blank"
                                rel="noreferrer"
                                data-testid={`gallery-video-${v.id}`}
                                className="group block"
                            >
                                <div className="img-frame relative aspect-video overflow-hidden rounded-2xl">
                                    <img
                                        src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                                        alt={v.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                                    />
                                    <span className="absolute inset-0 grid place-items-center bg-wine-dark/25 transition-colors group-hover:bg-wine-dark/10">
                                        <span className="grid h-12 w-12 place-items-center rounded-full bg-ivory text-accent shadow-lg transition-transform duration-300 group-hover:scale-110">
                                            <Play size={18} className="ml-0.5" />
                                        </span>
                                    </span>
                                </div>
                                <p className="mt-3 font-display text-base font-bold text-ink">{v.title}</p>
                                <p className="text-xs text-smoke">{v.note}</p>
                            </a>
                        </Reveal>
                    ))}
                </div>
            </div>

            <AnimatePresence>{selected && <Lightbox item={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
        </div>
    );
}

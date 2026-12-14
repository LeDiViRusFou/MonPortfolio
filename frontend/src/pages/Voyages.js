import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, X } from "lucide-react";
import { VOYAGES } from "@/data/site";
import { t } from "@/i18n";
import { Reveal } from "@/components/deco";
import { IllustratedHeading, Flourish } from "@/components/Illustrations";
import TravelMap from "@/components/TravelMap";

function Trip({ v, onOpen, flip }) {
    const [lead, ...rest] = v.photos;
    return (
        <section data-testid={`voyage-${v.key}`} className="mt-20 first:mt-14">
            <div className={`grid items-start gap-10 lg:grid-cols-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Reveal className="lg:col-span-5">
                    <button onClick={() => onOpen(lead)} data-testid={`voyage-${v.key}-lead`} className="img-frame group block w-full overflow-hidden rounded-[2rem]">
                        <img src={lead.src} alt={lead.caption} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    </button>
                    <p className="mt-3 text-xs font-semibold text-smoke">{lead.caption}</p>
                </Reveal>
                <div className="lg:col-span-7">
                    <Reveal>
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                            <MapPin size={13} className="text-blush" /> {v.country} · {v.when}
                        </p>
                        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{v.city}</h2>
                        <p className="mt-1 font-serif text-lg italic leading-relaxed text-smoke">{v.school}</p>
                        <div className="mt-5 space-y-4 text-base leading-relaxed text-smoke">
                            {v.text.map((p, i) => (
                                <p key={i}>{p}</p>
                            ))}
                        </div>
                    </Reveal>
                    <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                        {rest.map((ph, i) => (
                            <Reveal key={ph.src} delay={(i % 3) * 0.06}>
                                <button onClick={() => onOpen(ph)} data-testid={`voyage-photo-${v.key}-${i}`} className="group block w-full text-left">
                                    <span className="block overflow-hidden rounded-2xl">
                                        <img src={ph.src} alt={ph.caption} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                                    </span>
                                    <span className="mt-2 block text-xs leading-snug text-smoke">{ph.caption}</span>
                                </button>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function Voyages() {
    const [open, setOpen] = useState(null);
    return (
        <div data-testid="page-voyages" className="px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <IllustratedHeading motif="suitcase">
                        <p className="inline-flex items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                            <Flourish size={12} className="text-blush" /> {t("Voyages")}
                        </p>
                        <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
                            {t("Apprendre ailleurs,")} <span className="font-serif font-semibold italic tracking-normal pr-[0.08em]">{t("en vrai")}</span>.
                        </h1>
                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-smoke">
                            {t("Un séjour d'études, une summer school, deux cultures et beaucoup de photos. Cliquez pour agrandir.")}
                        </p>
                    </IllustratedHeading>
                    <TravelMap />
                </Reveal>
                {VOYAGES.map((v, i) => (
                    <Trip key={v.key} v={v} flip={i % 2 === 1} onOpen={setOpen} />
                ))}
            </div>
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(null)}
                        data-testid="voyage-lightbox"
                        className="fixed inset-0 z-[80] flex items-center justify-center bg-wine-dark/90 p-5 backdrop-blur-sm"
                    >
                        <div onClick={(e) => e.stopPropagation()} className="max-w-4xl">
                            <img src={open.src} alt={open.caption} className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain" />
                            <div className="mt-4 flex items-center justify-between gap-4">
                                <p className="font-display text-base font-bold text-bone">{open.caption}</p>
                                <button onClick={() => setOpen(null)} aria-label="Fermer" data-testid="voyage-lightbox-close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-blush/50 text-bone hover:bg-blush hover:text-wine">
                                    <X size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

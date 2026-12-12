import { useRef } from "react";
import { t } from "@/i18n";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight, Check, Download, ExternalLink, Sparkles } from "lucide-react";
import { PROFILE, PROJECTS, HOME_PROJECTS } from "@/data/site";
import { MaskedLines, MarqueeBand, Reveal, SectionHead, Sparkle, Sticker, GlossyBubble, ButtonPrimary } from "@/components/deco";
import ProjectCard from "@/components/ProjectCard";
import VideoCarousel from "@/components/VideoCarousel";


function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const yImg = useTransform(scrollYProgress, [0, 1], [0, 70]);
    const yDeco = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <section ref={ref} className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:pt-40">
            <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <Reveal>
                        <p className="inline-flex items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                            <Sparkle size={12} className="text-blush" />
                            Clément Faillet-Turon — {PROFILE.title}
                        </p>
                    </Reveal>
                    <h1
                        data-testid="hero-title"
                            className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.3rem] xl:text-[3.8rem]"
                    >
                        <MaskedLines lines={PROFILE.heroLines} />
                    </h1>
                    <Reveal delay={0.55}>
                        <p className="mt-6 max-w-xl text-base leading-relaxed text-smoke sm:text-lg">
                            {PROFILE.intro}
                        </p>
                    </Reveal>
                    <Reveal delay={0.7} className="mt-9 flex flex-wrap items-center gap-4">
                        <Link
                            to="/projets"
                            data-testid="hero-cta-projects"
                            className="inline-flex items-center gap-2 rounded-full bg-wine px-7 py-3.5 text-sm font-bold text-bone shadow-[0_14px_30px_-12px_rgba(74,14,23,0.5)] transition-all duration-300 hover:scale-[1.03] hover:bg-wine-hover active:scale-[0.97]"
                        >
                            {t("Explorer mes projets")} <ArrowRight size={16} />
                        </Link>
                        <a
                            href={PROFILE.cvUrl}
                            download
                            data-testid="hero-cta-cv"
                            className="inline-flex items-center gap-2 rounded-full border border-wine/20 bg-ivory-light px-7 py-3.5 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush active:scale-[0.97]"
                        >
                            <Download size={16} /> {t("Télécharger mon CV")}
                        </a>
                    </Reveal>
                </div>

                <div className="relative lg:col-span-5">
                    <motion.div style={{ y: yImg }} className="relative z-10 mx-auto max-w-sm">
                        <motion.div
                            initial={{ opacity: 0, y: 40, rotate: 4 }}
                            animate={{ opacity: 1, y: 0, rotate: 2 }}
                            transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="img-frame relative aspect-[4/5] overflow-hidden rounded-[2rem]"
                        >
                            <img
                                data-testid="hero-portrait"
                                src="/images/crea/moi-fleurs.png"
                                alt="Clément Faillet-Turon, portrait créatif"
                                className="h-full w-full object-cover"
                            />
                        </motion.div>
                        <div className="absolute -left-6 top-8 z-20 sm:-left-10" style={{ y: yDeco }}>
                            <Sticker rotate="-6deg">
                                <Sparkles size={13} className="text-blush" /> {t("Fondateur de Songes Câlins")}
                            </Sticker>
                        </div>
                        <div className="absolute -bottom-5 -right-2 z-20 sm:-right-6" style={{ y: yDeco }}>
                            <Sticker rotate="3deg">{t("Stage 5 mois · Alternance")}</Sticker>
                        </div>
                    </motion.div>
                    <motion.div style={{ y: yDeco }} className="pointer-events-none absolute inset-0" aria-hidden="true">
                        <GlossyBubble className="animate-float absolute -right-4 top-0 h-24 w-24 opacity-90" />
                        <GlossyBubble className="absolute -left-8 bottom-10 h-14 w-14 opacity-70" />
                        <Sparkle size={26} className="animate-spin-slower absolute -top-6 right-10 text-blush" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function SongesFeature() {
    const songes = PROJECTS.find((p) => p.slug === "songes-calins");
    return (
        <section className="px-5 py-20 sm:px-8 lg:py-28">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <div data-testid="songes-feature" className="img-frame overflow-hidden rounded-[2.5rem] bg-ivory-light">
                        <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
                            <div className="space-y-5">
                                <div className="img-frame overflow-hidden rounded-3xl">
                                    <img src="/images/songes/hero.jpg" alt="Le rituel du soir avec une veilleuse Songes Câlins" loading="lazy" className="h-auto w-full" />
                                </div>
                                <div className="grid grid-cols-3 gap-5">
                                    {["/images/songes/lapin-mignon.jpg", "/images/songes/licorne.jpg", "/images/songes/tortue.jpg"].map((src, i) => (
                                        <div key={i} className="img-frame overflow-hidden rounded-2xl">
                                            <img src={src} alt="Veilleuse Songes Câlins" loading="lazy" className="h-auto w-full" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                                    <Sparkle size={13} className="text-blush" /> {t("Projet personnel · E-commerce")}
                                </p>
                                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                                    Songes <span className="font-serif italic font-semibold tracking-normal pr-[0.08em]">Câlins</span>
                                </h2>
                                <p className="mt-5 text-base leading-relaxed text-smoke">
                                    {t("Ma boutique en ligne de veilleuses pour bébés et enfants : lapin, licorne ou tortue, un petit compagnon lumineux qui prend place dans le rituel du soir. Je l'ai construite de A à Z — du choix des modèles au service client.")}
                                </p>
                                <ul className="mt-7 space-y-3.5">
                                    {[
                                        "Une boutique Shopify complète : fiches produits, avis parents, guide de choix",
                                        "Un ton tendre et rassurant, pensé pour les parents au moment du coucher",
                                        "Le journal, la FAQ, les retours accompagnés — tous les détails qui rassurent",
                                        "Des prix clairs, dès 22,99 €",
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-smoke">
                                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-blush-soft text-accent">
                                                <Check size={12} />
                                            </span>
                                            {t(item)}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-9 flex flex-wrap gap-4">
                                    <a
                                        href="https://songescalins.fr"
                                        target="_blank"
                                        rel="noreferrer"
                                        data-testid="songes-link-site"
                                        className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-bold text-bone transition-all duration-300 hover:scale-[1.03] hover:bg-wine-hover"
                                    >
                                        {t("Visiter songescalins.fr")} <ExternalLink size={15} />
                                    </a>
                                    <Link
                                        to={`/projets/${songes.slug}`}
                                        data-testid="songes-link-case"
                                        className="inline-flex items-center gap-2 rounded-full border border-wine/20 px-6 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush"
                                    >
                                        {t("Lire l'étude de cas")} <ArrowUpRight size={15} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

function SelectedProjects() {
    const list = HOME_PROJECTS.map((slug) => PROJECTS.find((p) => p.slug === slug));
    return (
        <section className="px-5 py-20 sm:px-8 lg:py-28">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <SectionHead kicker={t("Projets")} title={t("Trois projets, trois façons de travailler.")}>
                        {t("Des stratégies de marque à l'UX terrain : voici ceux par lesquels commencer.")}
                    </SectionHead>
                    <Reveal delay={0.15}>
                        <Link
                            to="/projets"
                            data-testid="home-link-all-projects"
                            className="inline-flex items-center gap-2 rounded-full border border-wine/20 px-6 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush"
                        >
                            {t("Tous les projets")} <ArrowRight size={15} />
                        </Link>
                    </Reveal>
                </div>
                <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3" data-testid="home-projects-grid">
                    {list.map((p, i) => (
                        <Reveal key={p.slug} delay={i * 0.12} className="h-full">
                            <ProjectCard p={p} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

function LookingFor() {
    return (
        <section className="px-5 py-20 sm:px-8 lg:py-24">
            <div className="mx-auto max-w-6xl">
                <SectionHead kicker={t("Disponible")} title={t("Ce que je cherche, en clair.")}>
                    {t("Si vous lisez cette page, c'est peut-être que vous cherchez quelqu'un comme moi.")}
                </SectionHead>
                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {PROFILE.lookingFor.map((l, i) => (
                        <Reveal key={l.title} delay={i * 0.12} className="h-full">
                            <div className="h-full rounded-3xl border border-blush/30 bg-blush-soft p-8 transition-transform duration-300 hover:-translate-y-1.5">
                                <p className="font-display text-5xl font-extrabold text-blush">0{i + 1}</p>
                                <h3 className="mt-4 font-display text-xl font-bold text-ink">{l.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-smoke">{l.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                    <Reveal delay={0.24} className="h-full">
                        <div className="flex h-full flex-col justify-between rounded-3xl bg-wine p-8 text-bone">
                            <div>
                                <h3 className="font-display text-xl font-bold">{t("Mon CV, en un clic")}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-bone/70">
                                    {t("Une page, l'essentiel : mon parcours, mes projets et comment me joindre.")}
                                </p>
                            </div>
                            <a
                                href={PROFILE.cvUrl}
                                download
                                data-testid="home-cv-download"
                                className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-ivory px-6 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03]"
                            >
                                <Download size={15} /> {t("Télécharger le CV")}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

function FinalCta() {
    return (
        <section className="px-5 pb-24 pt-8 sm:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <div className="dotted-grid relative overflow-hidden rounded-[2.5rem] bg-wine px-6 py-16 text-center text-bone sm:px-12">
                        <Sparkle size={30} className="animate-spin-slower absolute left-10 top-10 text-blush-light" />
                        <Sparkle size={20} className="animate-spin-slower absolute bottom-12 right-14 text-blush" />
                        <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                            {t("Un stage, une alternance, ou juste envie d'échanger ?")}
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-bone/70">
                            {t("Écrivez-moi en deux minutes — je réponds à tout, sérieusement.")}
                        </p>
                        <Link
                            to="/contact"
                            data-testid="home-final-cta"
                            className="mt-9 inline-flex items-center gap-2 rounded-full bg-ivory px-8 py-4 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.04]"
                        >
                            {t("Me contacter")} <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

function WhoTeaser() {
    const pics = [
        ["/images/moi/m11.jpg", t("Le Sancy"), "-6deg", "qjs-teaser-1"],
        ["/images/moi/m24.jpg", "Clément", "3deg", "qjs-teaser-2"],
        ["/images/moi/m18.jpg", t("Street art"), "-2deg", "qjs-teaser-3"],
    ];
    return (
        <section className="px-5 py-16 sm:px-8 lg:py-24">
            <Reveal className="mx-auto max-w-6xl">
                <Link to="/qui-je-suis" data-testid="home-who-teaser" className="group grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-blush-soft p-7 sm:p-12 lg:grid-cols-2">
                    <div>
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                            <Sparkle size={13} className="text-blush" /> {t("Qui je suis ?")}
                        </p>
                        <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl">
                            {t("Un aventurier, un photographe,")} <span className="font-serif font-semibold italic tracking-normal pr-[0.08em]">{t("un amoureux de la vie.")}</span>
                        </h2>
                        <p className="mt-4 max-w-md text-base leading-relaxed text-smoke">{t("Montagne, escalade, photo, voyages, voitures… et la timidité que j'ai appris à transformer en force.")}</p>
                        <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-bold text-bone transition-transform duration-300 group-hover:scale-[1.04]">
                            {t("Découvrir qui je suis")} <ArrowUpRight size={15} />
                        </span>
                    </div>
                    <div className="relative mx-auto flex h-[300px] w-full max-w-md items-center justify-center sm:h-[360px]">
                        {pics.map(([src, cap, rot, id], i) => (
                            <span
                                key={id}
                                data-testid={id}
                                style={{ transform: `rotate(${rot})`, left: `${i * 30}%`, zIndex: i === 1 ? 3 : 1, top: i === 1 ? "0%" : "12%" }}
                                className="absolute w-[42%] rounded-2xl bg-ivory-light p-2 pb-3 shadow-[0_24px_50px_-24px_rgba(74,14,23,0.5)] transition-transform duration-500 group-hover:-translate-y-2"
                            >
                                <span className="block aspect-[4/5] overflow-hidden rounded-xl">
                                    <img src={src} alt={cap} loading="lazy" className="h-full w-full object-cover" />
                                </span>
                                <span className="mt-1.5 block px-1 font-serif text-xs italic text-smoke">{cap}</span>
                            </span>
                        ))}
                    </div>
                </Link>
            </Reveal>
        </section>
    );
}

export default function Home() {
    return (
        <div data-testid="page-home">
            <Hero />
            <MarqueeBand items={PROFILE.marquee} />
            <SongesFeature />
            <WhoTeaser />
            <SelectedProjects />
            <section className="px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-6xl">
                    <SectionHead kicker={t("Vidéo")} title={t("Mes vidéos, en un coup d'œil.")} className="mb-10">
                        {t("Tournage, montage, prise de parole : faites défiler.")}
                    </SectionHead>
                    <VideoCarousel />
                </div>
            </section>
            <LookingFor />
            <FinalCta />
        </div>
    );
}

import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Camera, Car, Dumbbell, Mountain, Users, X } from "lucide-react";
import { PROFILE } from "@/data/site";
import { getLang } from "@/i18n";
import { MaskedLines, Reveal, Sticker } from "@/components/deco";
import { Illustration, Flourish } from "@/components/Illustrations";

const M = (n) => `/images/moi/m${n}.jpg`;

const COPY = {
    fr: {
        kicker: "Qui je suis ?",
        hero: [{ text: "Un aventurier," }, { text: "un photographe,", serif: true }, { text: "un amoureux de la vie." }],
        heroText: "Je vois la beauté dans les détails. J'aime voyager, découvrir des cultures, ma région et ses montagnes, la musique, les voitures. Et je suis toujours en première ligne pour essayer quelque chose de nouveau.",
        tags: ["Montagne", "Escalade", "Callisthénie", "Musculation", "Photo", "Musique", "Voitures", "Vie associative"],
        before: { n: "01", label: "Avant", title: "Autrefois, j'étais un grand timide.", text: "Je ne sortais pas de chez moi, et j'enviais les autres. Puis il y a eu un long travail sur moi : apprendre à surpasser mes faiblesses, et en faire mes forces.", caption: "Un ami, que j'ai photographié dans le noir" },
        quote: "Ce qui me faisait peur est devenu ma plus grande force : ne jamais abandonner.",
        mountain: { n: "02", label: "Ma région", title: "Les volcans d'Auvergne, mon terrain de jeu.", text: "J'aime ma région et ses montagnes. Sorties en montagne, randonnées, du Sancy à la chaîne des Puys, levers et couchers de soleil : c'est là que je recharge les batteries.", box: "Un soir, j'ai traversé une tempête de neige pour monter au puy de Dôme.", boxCap: "La preuve, filmée en pleine nuit", caps: ["Au sommet du Sancy, sous la neige", "Le puy de Dôme", "Clermont-Ferrand, ma ville", "Les volcans au coucher du soleil", "Sur le toit de la région"] },
        body: { n: "03", label: "Se dépasser", title: "Le corps comme terrain d'entraînement.", text: "Musculation, callisthénie, escalade : la même idée à chaque fois. Se fixer un objectif un peu trop haut, et travailler jusqu'à l'atteindre.", cards: [["Musculation", "La régularité avant tout."], ["Callisthénie", "Le poids du corps, et beaucoup de patience."], ["Escalade", "Trouver la prise suivante, une à la fois."]] },
        eye: { n: "04", label: "L'œil", title: "La photo, ou l'art de voir les détails.", text: "Un mur peint, une statue, une ville la nuit : j'aime garder un souvenir en photo, ou créer des visuels à partir de ce qui m'entoure.", caps: ["Street art", "Une statue au musée", "La ville, la nuit", "Couleurs de rue", "La lumière en forêt"], insta: "Voir mes photos sur Instagram" },
        travel: { n: "05", label: "Ailleurs", title: "Voyager pour découvrir d'autres cultures.", text: "Dublin, une summer school à Lisbonne, Biarritz… chaque voyage m'apprend une autre façon de vivre et me donne de nouvelles idées.", caps: ["Biarritz", "Au pied du phare", "Une pause en ville"], link: "Voir mes voyages" },
        passions: { n: "06", label: "Passions", title: "Les belles voitures.", text: "J'ai un faible pour les belles voitures : le design, les lignes, toujours le soin du détail.", caps: ["Un classique", "Le rouge, évidemment", "Des lignes parfaites"] },
        involved: { n: "07", label: "S'impliquer", title: "Être là où les choses se passent.", text: "Je m'implique dans les associations et la vie de mon école. Galas, événements, projets : je préfère participer plutôt que regarder.", caption: "Soir de gala" },
        endTitle: "Je ne laisse jamais rien au hasard :",
        endSerif: "j'agis pour que les choses se passent.",
        endText: "Dans le pro comme dans la vie perso, je cherche toujours à me dépasser. Si c'est ce que vous cherchez dans une équipe, parlons-en.",
        cta: "Me contacter",
        projects: "Voir mes projets",
    },
    en: {
        kicker: "Who am I?",
        hero: [{ text: "An adventurer," }, { text: "a photographer,", serif: true }, { text: "in love with life." }],
        heroText: "I see beauty in the details. I love travelling, discovering cultures, my region and its mountains, music, cars. And I'm always first in line to try something new.",
        tags: ["Mountains", "Climbing", "Calisthenics", "Weight training", "Photo", "Music", "Cars", "Student life"],
        before: { n: "01", label: "Before", title: "I used to be very shy.", text: "I didn't go out, and I envied other people. Then came a long journey of working on myself: learning to overcome my weaknesses, and turn them into strengths.", caption: "A friend I photographed in the dark" },
        quote: "What used to scare me became my greatest strength: never giving up.",
        mountain: { n: "02", label: "My region", title: "The Auvergne volcanoes, my playground.", text: "I love my region and its mountains. Mountain outings, hikes, from the Sancy to the Chaîne des Puys, sunrises and sunsets: that's where I recharge.", box: "One night, I walked through a snowstorm to climb the Puy de Dôme.", boxCap: "The proof, filmed in the middle of the night", caps: ["At the top of the Sancy, in the snow", "The Puy de Dôme", "Clermont-Ferrand, my city", "Volcanoes at sunset", "On the roof of the region"] },
        body: { n: "03", label: "Pushing limits", title: "My body as a training ground.", text: "Weight training, calisthenics, climbing: the same idea every time. Set a goal slightly too high, and work until you reach it.", cards: [["Weight training", "Consistency first."], ["Calisthenics", "Bodyweight, and a lot of patience."], ["Climbing", "Find the next hold, one at a time."]] },
        eye: { n: "04", label: "The eye", title: "Photography, or the art of seeing details.", text: "A painted wall, a statue, a city at night: I love keeping a memory in a photo, or creating visuals from my surroundings.", caps: ["Street art", "A statue at the museum", "The city at night", "Street colours", "Light in the forest"], insta: "See my photos on Instagram" },
        travel: { n: "05", label: "Elsewhere", title: "Travelling to discover other cultures.", text: "Dublin, a summer school in Lisbon, Biarritz… every trip teaches me another way of living and gives me new ideas.", caps: ["Biarritz", "By the lighthouse", "A break in town"], link: "See my travels" },
        passions: { n: "06", label: "Passions", title: "Beautiful cars.", text: "I have a soft spot for beautiful cars: the design, the lines, and that same attention to detail.", caps: ["A classic", "Red, obviously", "Perfect lines"] },
        involved: { n: "07", label: "Getting involved", title: "Being where things happen.", text: "I get involved in associations and student life at my school. Galas, events, projects: I'd rather take part than watch.", caption: "Gala night" },
        endTitle: "I never leave anything to chance:",
        endSerif: "I act to make things happen.",
        endText: "At work and in life, I always try to push myself further. If that's what you look for in a team, let's talk.",
        cta: "Get in touch",
        projects: "See my projects",
    },
};

function Polaroid({ src, caption, rotate = 0, className = "", ratio = "aspect-[4/5]", onOpen, testid }) {
    return (
        <motion.button
            type="button"
            data-testid={testid}
            onClick={() => onOpen({ src, caption })}
            whileHover={{ rotate: 0, scale: 1.03, y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            style={{ rotate }}
            className={`group relative block h-fit w-full rounded-2xl bg-ivory-light p-2.5 pb-3 text-left shadow-[0_24px_50px_-24px_rgba(74,14,23,0.45)] ${className}`}
        >
            <span className="absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 rotate-[-3deg] rounded-sm bg-blush-light/80" aria-hidden="true" />
            <span className={`block overflow-hidden rounded-xl ${ratio}`}>
                <img src={src} alt={caption} loading="lazy" className="h-full w-full object-cover" />
            </span>
            <span className="mt-2 block px-1 font-serif text-sm italic leading-snug text-smoke">{caption}</span>
        </motion.button>
    );
}

const Doodle = ({ className = "", d = "M5 40 C 40 5, 80 5, 115 35" }) => (
    <svg viewBox="0 0 120 50" className={`pointer-events-none text-blush ${className}`} fill="none" aria-hidden="true">
        <motion.path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 6" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.2 }} />
        <path d="M108 26 L116 35 L105 38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

function Chapter({ c, children, motif, testid }) {
    return (
        <section data-testid={testid} className="relative py-16 sm:py-24">
            <Reveal className="relative z-10 max-w-2xl border-l-2 border-blush/40 pl-5 sm:border-0 sm:pl-0">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-wine font-display text-[11px] text-bone">{c.n}</span>
                    {c.label}
                    {motif && <Illustration motif={motif} className="ml-1 w-14 sm:w-20" />}
                </p>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl">{c.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-smoke sm:text-lg">{c.text}</p>
            </Reveal>
            <div className="relative z-10 mt-10">{children}</div>
        </section>
    );
}

const Ridge = () => (
    <svg viewBox="0 0 1200 140" preserveAspectRatio="none" className="h-24 w-full text-blush/25 sm:h-32" aria-hidden="true">
        <path d="M0 140 L0 110 L160 70 L260 95 L420 30 L520 60 L600 15 L690 58 L820 40 L960 90 L1080 65 L1200 100 L1200 140 Z" fill="currentColor" />
        <path d="M0 140 L0 125 L200 100 L380 118 L600 80 L760 112 L980 96 L1200 120 L1200 140 Z" fill="currentColor" opacity="0.7" />
    </svg>
);

export default function QuiJeSuis() {
    const c = COPY[getLang()] || COPY.fr;
    const [open, setOpen] = useState(null);
    const thread = useRef(null);
    const { scrollYProgress } = useScroll({ target: thread, offset: ["start 60%", "end 80%"] });
    const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

    return (
        <div data-testid="page-qui-je-suis" className="overflow-x-clip">
            {/* Hero */}
            <section className="relative px-5 pb-10 pt-32 sm:px-8 lg:pt-40">
                <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <p className="inline-flex items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                            <Flourish size={12} className="text-blush" /> {c.kicker}
                        </p>
                        <h1 data-testid="qjs-title" className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
                            <MaskedLines lines={c.hero} />
                        </h1>
                        <Reveal delay={0.5}>
                            <p className="mt-6 max-w-xl text-base leading-relaxed text-smoke sm:text-lg">{c.heroText}</p>
                        </Reveal>
                        <Reveal delay={0.65} className="mt-7 flex flex-wrap gap-2">
                            {c.tags.map((tag, i) => (
                                <motion.span key={tag} whileHover={{ y: -3, rotate: i % 2 ? 2 : -2 }} className="rounded-full border border-blush/40 bg-blush-soft px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-accent">
                                    {tag}
                                </motion.span>
                            ))}
                        </Reveal>
                    </div>
                    <div className="relative mx-auto w-full max-w-sm lg:col-span-5">
                        <Polaroid src={M(24)} caption="Clément Faillet-Turon" rotate={3} onOpen={setOpen} testid="qjs-hero-photo" />
                        <Illustration motif="camera" className="absolute -right-3 -top-9 z-20 w-24 rotate-12 sm:w-36" />
                        <div className="absolute -left-4 top-10 z-20 sm:-left-10">
                            <Sticker rotate="-7deg">
                                <Camera size={13} className="text-blush" /> {PROFILE.contact.instagramHandle}
                            </Sticker>
                        </div>
                        <div className="absolute -bottom-4 -right-2 z-20">
                            <Sticker rotate="4deg">
                                <Mountain size={13} className="text-blush" /> Clermont-Ferrand
                            </Sticker>
                        </div>
                    </div>
                </div>
            </section>

            <div ref={thread} className="relative px-5 sm:px-8">
                {/* scroll-drawn thread (desktop) */}
                <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
                    <motion.path
                        d="M50 0 C 90 60, 92 120, 70 170 S 8 260, 20 330 S 88 420, 80 490 S 10 580, 22 650 S 92 740, 78 810 S 30 900, 50 1000"
                        fill="none"
                        stroke="rgb(var(--c-blush))"
                        strokeOpacity="0.55"
                        strokeWidth="2"
                        strokeDasharray="1 0"
                        vectorEffect="non-scaling-stroke"
                        style={{ pathLength: draw }}
                    />
                </svg>

                <div className="mx-auto max-w-6xl">
                    {/* 01 before */}
                    <Chapter c={c.before} testid="qjs-before">
                        <div className="grid items-center gap-10 md:grid-cols-12">
                            <div className="md:col-span-5 md:col-start-2">
                                <Polaroid src={M(22)} caption={c.before.caption} rotate={-3} onOpen={setOpen} testid="qjs-before-photo" />
                            </div>
                            <Reveal className="md:col-span-5">
                                <blockquote data-testid="qjs-quote" className="relative rounded-[2rem] bg-wine p-8 text-bone sm:p-10">
                                    <Flourish motif="star" size={22} className="absolute right-6 top-6 text-blush-light" />
                                    <p className="font-serif text-2xl italic leading-[1.35] sm:text-3xl">« {c.quote} »</p>
                                </blockquote>
                            </Reveal>
                        </div>
                    </Chapter>

                    {/* 02 mountain */}
                    <Chapter c={c.mountain} motif="mountain" testid="qjs-mountain">
                        <div className="grid grid-cols-2 gap-5 md:grid-cols-12 md:gap-6">
                            <div className="col-span-2 md:col-span-7">
                                <Polaroid src={M(11)} caption={c.mountain.caps[0]} rotate={-1.5} ratio="aspect-[4/3]" onOpen={setOpen} testid="qjs-mountain-lead" />
                            </div>
                            <div className="col-span-2 flex flex-col justify-center gap-5 md:col-span-5">
                                <Reveal>
                                    <div className="relative rounded-3xl border-2 border-dashed border-blush/60 bg-blush-soft p-6">
                                        <Mountain size={20} className="text-accent" />
                                        <p className="mt-3 font-display text-lg font-bold leading-snug text-ink">{c.mountain.box}</p>
                                        <div className="mt-4 flex items-end gap-4">
                                            <video
                                                data-testid="qjs-snowstorm-video"
                                                src="/videos/puy-de-dome-tempete.mp4"
                                                className="aspect-[9/16] w-32 shrink-0 rounded-xl bg-wine-dark object-cover sm:w-36"
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                controls
                                                preload="metadata"
                                            />
                                            <p className="font-serif text-sm italic leading-snug text-smoke">{c.mountain.boxCap}</p>
                                        </div>
                                    </div>
                                </Reveal>
                                <Doodle className="hidden h-12 w-32 rotate-[160deg] self-start md:block" />
                                <Polaroid src={M(16)} caption={c.mountain.caps[1]} rotate={2.5} onOpen={setOpen} className="mx-auto max-w-[260px]" testid="qjs-mountain-pdd" />
                            </div>
                            <Polaroid src={M(15)} caption={c.mountain.caps[2]} rotate={2} onOpen={setOpen} className="md:col-span-3" testid="qjs-mountain-clermont" />
                            <Polaroid src={M(26)} caption={c.mountain.caps[3]} rotate={-2} ratio="aspect-[16/9]" onOpen={setOpen} className="self-center md:col-span-6" testid="qjs-mountain-sunset" />
                            <Polaroid src={M(14)} caption={c.mountain.caps[4]} rotate={3} onOpen={setOpen} className="col-span-2 mx-auto max-w-[260px] md:col-span-3 md:max-w-none" testid="qjs-mountain-feet" />
                        </div>
                        <div className="mt-10">
                            <Ridge />
                        </div>
                    </Chapter>

                    {/* 03 body */}
                    <Chapter c={c.body} testid="qjs-body">
                        <div className="grid gap-5 sm:grid-cols-3">
                            {c.body.cards.map(([title, text], i) => {
                                const Icon = [Dumbbell, Users, Mountain][i];
                                return (
                                    <Reveal key={title} delay={i * 0.1}>
                                        <motion.div whileHover={{ y: -6, rotate: i === 1 ? 0 : i ? 1.5 : -1.5 }} className={`h-full rounded-3xl p-7 ${i === 1 ? "bg-wine text-bone" : "border border-ivory-border bg-ivory-light"}`}>
                                            <span className={`grid h-12 w-12 place-items-center rounded-2xl ${i === 1 ? "bg-blush text-wine" : "gloss-bubble text-wine"}`}>
                                                <Icon size={20} className={i === 1 ? "" : "text-wine"} />
                                            </span>
                                            <p className={`mt-6 font-display text-2xl font-extrabold ${i === 1 ? "text-bone" : "text-ink"}`}>{title}</p>
                                            <p className={`mt-2 text-sm leading-relaxed ${i === 1 ? "text-bone/80" : "text-smoke"}`}>{text}</p>
                                        </motion.div>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </Chapter>

                    {/* 04 eye */}
                    <Chapter c={c.eye} motif="camera" testid="qjs-eye">
                        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                            <Polaroid src={M(18)} caption={c.eye.caps[0]} rotate={-2} onOpen={setOpen} testid="qjs-eye-1" />
                            <Polaroid src={M(8)} caption={c.eye.caps[1]} rotate={2} onOpen={setOpen} className="md:mt-12" testid="qjs-eye-2" />
                            <Polaroid src={M(9)} caption={c.eye.caps[2]} rotate={-1} ratio="aspect-[4/3]" onOpen={setOpen} className="col-span-2 self-center" testid="qjs-eye-3" />
                            <Polaroid src={M(19)} caption={c.eye.caps[3]} rotate={1.5} onOpen={setOpen} className="md:col-start-2" testid="qjs-eye-4" />
                            <Polaroid src={M(10)} caption={c.eye.caps[4]} rotate={-2.5} onOpen={setOpen} testid="qjs-eye-5" />
                            <div className="col-span-2 flex items-center">
                                <a href={PROFILE.contact.instagram} target="_blank" rel="noreferrer" data-testid="qjs-instagram-link" className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-bold text-bone transition-transform duration-300 hover:scale-[1.03]">
                                    <Camera size={15} /> {c.eye.insta} <ArrowUpRight size={15} />
                                </a>
                            </div>
                        </div>
                    </Chapter>

                    {/* 05 travel */}
                    <Chapter c={c.travel} motif="suitcase" testid="qjs-travel">
                        <div className="grid grid-cols-2 items-start gap-5 md:grid-cols-12">
                            <Polaroid src={M(5)} caption={c.travel.caps[0]} rotate={-2} onOpen={setOpen} className="md:col-span-4" testid="qjs-travel-1" />
                            <Polaroid src={M(28)} caption={c.travel.caps[1]} rotate={2} onOpen={setOpen} className="md:col-span-3 md:mt-16" testid="qjs-travel-2" />
                            <Polaroid src={M(20)} caption={c.travel.caps[2]} rotate={-1} onOpen={setOpen} className="col-span-2 mx-auto max-w-[280px] md:col-span-3 md:max-w-none" testid="qjs-travel-3" />
                            <div className="col-span-2 flex items-center md:col-span-2 md:h-full">
                                <Link to="/voyages" data-testid="qjs-voyages-link" className="inline-flex items-center gap-2 rounded-full border border-wine/20 px-5 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03] hover:border-blush">
                                    {c.travel.link} <ArrowUpRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </Chapter>

                    {/* 06 passions */}
                    <Chapter c={c.passions} testid="qjs-passions">
                        <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
                            <Polaroid src={M(2)} caption={c.passions.caps[0]} rotate={-1.5} ratio="aspect-[4/3]" onOpen={setOpen} testid="qjs-car-1" />
                            <Polaroid src={M(4)} caption={c.passions.caps[1]} rotate={2} onOpen={setOpen} className="row-span-2" testid="qjs-car-2" />
                            <Polaroid src={M(6)} caption={c.passions.caps[2]} rotate={-2} ratio="aspect-[4/3]" onOpen={setOpen} testid="qjs-car-3" />
                            <Reveal className="flex items-center gap-3 rounded-3xl border border-blush/30 bg-blush-soft p-6 md:col-span-2">
                                <Car size={22} className="shrink-0 text-accent" />
                                <p className="font-serif text-lg italic leading-snug text-ink">{c.passions.text}</p>
                            </Reveal>
                        </div>
                    </Chapter>

                    {/* 07 involved */}
                    <Chapter c={c.involved} testid="qjs-involved">
                        <div className="mx-auto max-w-xs md:ml-[16%] md:mx-0">
                            <Polaroid src={M(7)} caption={c.involved.caption} rotate={-2.5} onOpen={setOpen} testid="qjs-gala" />
                        </div>
                    </Chapter>
                </div>
            </div>

            {/* closing */}
            <section className="px-5 pb-24 pt-8 sm:px-8">
                <Reveal className="mx-auto max-w-6xl">
                    <div className="dotted-grid relative overflow-hidden rounded-[2.5rem] bg-wine px-6 py-16 text-bone sm:px-14">
                        <Illustration motif="flower" className="absolute right-2 top-2 w-14 rotate-12 sm:right-6 sm:top-5 sm:w-24" />
                        <h2 data-testid="qjs-closing" className="max-w-3xl font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl">
                            {c.endTitle} <span className="font-serif font-semibold italic tracking-normal">{c.endSerif}</span>
                        </h2>
                        <p className="mt-5 max-w-xl text-bone/80">{c.endText}</p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Link to="/contact" data-testid="qjs-contact-cta" className="inline-flex items-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-bold text-accent transition-transform duration-300 hover:scale-[1.04]">
                                {c.cta} <ArrowUpRight size={16} />
                            </Link>
                            <Link to="/projets" data-testid="qjs-projects-cta" className="inline-flex items-center gap-2 rounded-full border border-blush/50 px-7 py-3.5 text-sm font-bold text-bone transition-transform duration-300 hover:scale-[1.04]">
                                {c.projects}
                            </Link>
                        </div>
                    </div>
                </Reveal>
            </section>

            <AnimatePresence>
                {open && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} data-testid="qjs-lightbox" className="fixed inset-0 z-[80] flex items-center justify-center bg-wine-dark/90 p-5 backdrop-blur-sm">
                        <div onClick={(e) => e.stopPropagation()} className="max-w-4xl">
                            <img src={open.src} alt={open.caption} className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain" />
                            <div className="mt-4 flex items-center justify-between gap-4">
                                <p className="font-serif text-lg italic text-bone">{open.caption}</p>
                                <button onClick={() => setOpen(null)} aria-label="Fermer" data-testid="qjs-lightbox-close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-blush/50 text-bone hover:bg-blush hover:text-wine">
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

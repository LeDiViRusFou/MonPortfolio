import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { t } from "@/i18n";
import { Illustration } from "@/components/Illustrations";
import "./topic-deck.css";

const TOPICS = [
    {
        motif: "flower",
        tone: "bg-blush-soft",
        title: "Construire une marque",
        description: "Avec Songes Câlins, je crée l’identité de ma boutique Shopify, je pilote le site et je travaille sur son acquisition.",
        action: "Découvrir Songes Câlins",
        to: "/projets/songes-calins",
    },
    {
        motif: "camera",
        tone: "bg-ivory-light",
        title: "Photo et vidéo",
        description: "De la prise de vue au montage, je crée des visuels pour des marques et pour mes projets personnels.",
        action: "Parcourir la galerie",
        to: "/galerie",
    },
    {
        motif: "star",
        tone: "bg-ivory-card",
        title: "Comprendre avant de créer",
        description: "Stratégie de communication, UX, personas et analyse de données. Mes études de cas montrent comment je passe de la recherche à l’action.",
        action: "Voir mes études de cas",
        to: "/projets",
    },
    {
        motif: "heart",
        tone: "bg-wine text-bone",
        title: "Stage et alternance",
        description: "Je cherche un stage de cinq mois en marketing digital ou en e-commerce, puis une alternance pour ma troisième année.",
        action: "Parlons-en",
        to: "/contact",
    },
];

export default function TopicDeck() {
    return (
        <section className="border-y border-blush/25 bg-ivory-light px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="topic-deck-title">
            <div className="topic-deck mx-auto max-w-6xl">
                <div className="topic-deck__intro">
                    <h2 id="topic-deck-title" className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
                        {t("Ce que je fais")}
                    </h2>
                    <p className="mt-4 max-w-xs text-base leading-relaxed text-smoke">
                        {t("De la stratégie à l’image, voici ce que j’aime construire et la suite que je cherche.")}
                    </p>
                </div>

                <ul role="list" className="topic-deck__list">
                    {TOPICS.map((topic, index) => (
                        <li
                            key={topic.motif}
                            className={`topic-deck__card grid items-center gap-2 rounded-[1.75rem] border border-blush/40 p-5 sm:gap-4 sm:p-8 ${topic.tone}`}
                            style={{ "--card-index": index }}
                        >
                            <div className="min-w-0">
                                <h3 className="font-display text-xl font-extrabold leading-tight sm:text-3xl">{t(topic.title)}</h3>
                                <p className="mt-3 max-w-md text-sm leading-relaxed sm:text-base">{t(topic.description)}</p>
                                <Link
                                    to={topic.to}
                                    className="mt-5 inline-flex items-center gap-1.5 rounded-sm text-sm font-bold underline decoration-1 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                                >
                                    {t(topic.action)} <ArrowUpRight size={14} aria-hidden="true" />
                                </Link>
                            </div>
                            <Illustration motif={topic.motif} className="topic-deck__art w-full" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

import { Link } from "react-router-dom";
import { t } from "@/i18n";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone, ExternalLink, Camera, Navigation } from "lucide-react";
import { PROFILE } from "@/data/site";
import { Flourish } from "@/components/Illustrations";

export default function Footer() {
    const toTop = () => {
        if (window.__lenis) window.__lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const contactItems = [
        { icon: Mail, label: "E-mail", value: PROFILE.contact.email || "[votre e-mail]", href: PROFILE.contact.email ? `mailto:${PROFILE.contact.email}` : null, testid: "footer-email" },
        { icon: Phone, label: "Téléphone", value: PROFILE.contact.phone || "[à compléter]", href: PROFILE.contact.phone ? `tel:${PROFILE.contact.phoneHref}` : null, testid: "footer-phone" },
        { icon: MapPin, label: "Localisation", value: PROFILE.contact.location, href: null, testid: "footer-location" },
        { icon: Navigation, label: "Mobilité", value: PROFILE.contact.mobility, href: null, testid: "footer-mobility" },
        { icon: Camera, label: "Instagram", value: PROFILE.contact.instagramHandle, href: PROFILE.contact.instagram, testid: "footer-instagram" },
        { icon: ExternalLink, label: "LinkedIn", value: PROFILE.contact.linkedin ? "linkedin.com/in/clement-faillet-turon" : "[à compléter]", href: PROFILE.contact.linkedin, testid: "footer-linkedin" },
    ];

    return (
        <footer data-testid="footer" className="print:hidden relative overflow-hidden bg-wine-dark text-bone">
            <div className="dotted-grid absolute inset-0 opacity-20" aria-hidden="true" />
            <div className="relative mx-auto max-w-6xl px-6 pb-12 pt-20 sm:px-10">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blush-light">
                    <Flourish size={13} /> {t("Discutons")}
                </p>
                <h2 className="mt-4 max-w-3xl font-display text-2xl font-bold leading-tight sm:text-3xl">
                    {t("Un stage de 5 mois, une alternance ou juste un café pour parler e-commerce ?")}
                </h2>
                <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                        to="/contact"
                        data-testid="footer-cta-contact"
                        className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-bold text-accent transition-all duration-300 hover:scale-[1.03]"
                    >
                        {t("M'écrire")} <ArrowUpRight size={16} />
                    </Link>
                    <a
                        href={PROFILE.cvUrl}
                        download
                        data-testid="footer-cv-download"
                        className="inline-flex items-center gap-2 rounded-full border border-blush/40 px-6 py-3 text-sm font-bold text-bone transition-all duration-300 hover:scale-[1.03] hover:bg-wine"
                    >
                        {t("Télécharger mon CV")}
                    </a>
                </div>

                <div className="mt-14 grid gap-10 border-t border-blush/20 pt-10 sm:grid-cols-3">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blush-light">{t("Me trouver")}</p>
                        <ul className="mt-4 space-y-3 text-sm">
                            {contactItems.map((c) => (
                                <li key={c.label} data-testid={c.testid} className="flex items-center gap-3">
                                    <c.icon size={15} className="shrink-0 text-blush" />
                                    {c.href ? (
                                        <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="link-underline text-bone/90">
                                            {c.value}
                                        </a>
                                    ) : (
                                        <span className="text-bone/80">{c.value}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blush-light">{t("Le site")}</p>
                        <ul className="mt-4 space-y-3 text-sm">
                            {[
                                ["/", "Accueil"],
                                ["/qui-je-suis", "Qui je suis ?"],
                                ["/projets", "Projets"],
                                ["/a-propos", "À propos"],
                                ["/galerie", "Galerie"],
                                ["/voyages", "Voyages"],
                                ["/contact", "Contact"],
                                ["/pourquoi-moi", "Pourquoi moi"],
                            ].map(([to, label]) => (
                                <li key={to}>
                                    <Link to={to} className="link-underline text-bone/90">
                                        {t(label)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-blush-light">{t("Mon projet")}</p>
                        <a
                            href="https://songescalins.fr"
                            target="_blank"
                            rel="noreferrer"
                            data-testid="footer-songes-link"
                            className="link-underline mt-4 inline-block text-sm text-bone/90"
                        >
                            Songes Câlins (songescalins.fr)
                        </a>
                        <p className="mt-3 text-sm leading-relaxed text-bone/60">
                            {t("Des veilleuses pleines de tendresse pour les rituels du soir des bébés et enfants.")}
                        </p>
                    </div>
                </div>

                <div className="mt-14 select-none" aria-hidden="true" data-testid="footer-watermark">
                    <p className="text-center font-display font-extrabold leading-[1.05] text-blush/15" style={{ fontSize: "min(5.8vw, 72px)" }}>
                        <span className="block whitespace-nowrap">CLÉMENT</span>
                        <span className="block whitespace-nowrap">FAILLET--TURON</span>
                    </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-blush/20 pt-6 text-xs text-bone/60">
                    <p>© {new Date().getFullYear()} Clément Faillet-Turon. {t("Conçu avec passion.")}</p>
                    <button
                        data-testid="footer-back-to-top"
                        onClick={toTop}
                        className="inline-flex items-center gap-2 rounded-full border border-blush/40 px-4 py-2 font-bold text-bone transition-all duration-300 hover:bg-blush hover:text-accent"
                    >
                        {t("Haut de page")} <ArrowUp size={14} />
                    </button>
                </div>
            </div>
        </footer>
    );
}

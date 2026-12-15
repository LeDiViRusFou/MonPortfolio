import { useState, useEffect } from "react";
import { t, useLang } from "@/i18n";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { Flourish } from "@/components/Illustrations";

const LINKS = [
    { to: "/qui-je-suis", label: "Qui je suis ?" },
    { to: "/projets", label: "Projets" },
    { to: "/a-propos", label: "À propos" },
    { to: "/galerie", label: "Galerie" },
    { to: "/voyages", label: "Voyages" },
    { to: "/contact", label: "Contact" },
];

export const Logo = ({ className = "" }) => (
    <Link to="/" data-testid="nav-logo" className={`group flex items-center gap-2.5 ${className}`}>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-wine transition-transform duration-300 group-hover:rotate-6">
            <Flourish size={18} className="text-blush-light transition-transform duration-300 group-hover:scale-125" />
        </span>
        <span className="hidden font-display text-sm font-bold leading-tight text-ink sm:block lg:hidden xl:block">
            Clément Faillet-Turon
            <span className="block whitespace-nowrap font-body text-[9px] font-semibold uppercase tracking-[0.16em] text-smoke">
                Brand & Content Strategist
            </span>
        </span>
    </Link>
);

export default function Nav() {
    const [open, setOpen] = useState(false);
    const [night, setNight] = useState(() => document.documentElement.classList.contains("night"));
    const { pathname } = useLocation();
    const { lang, setLang } = useLang();

    const toggleTheme = () => {
        const next = !night;
        setNight(next);
        document.documentElement.classList.toggle("night", next);
        try {
            localStorage.setItem("cft-theme", next ? "night" : "day");
        } catch (e) {}
    };

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    return (
        <header className="print:hidden fixed inset-x-0 top-4 z-50 flex justify-center px-4">
            <div className="relative flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border border-blush/30 bg-ivory/85 px-4 py-2.5 shadow-[0_8px_30px_rgba(74,14,23,0.08)] backdrop-blur-xl sm:px-5">
                <Logo />
                <nav data-testid="nav-links" className="hidden items-center gap-0.5 lg:flex">
                    {LINKS.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            end={l.to === "/"}
                            className={({ isActive }) =>
                                `whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
                                    isActive ? "bg-wine text-bone" : "text-smoke hover:bg-blush-soft hover:text-accent"
                                }`
                            }
                        >
                            {t(l.label)}
                        </NavLink>
                    ))}
                </nav>
                <div className="flex shrink-0 items-center gap-2">
                    <span
                        data-testid="nav-availability-badge"
                        className="hidden items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-accent"
                    >
                        <span className="animate-pulse-dot h-2 w-2 rounded-full bg-blush" />
                        {t("Stage & alternance")}
                    </span>
                    <button
                        data-testid="lang-toggle"
                        onClick={() => setLang(lang === "fr" ? "en" : "fr")}
                        aria-label={lang === "fr" ? "Switch to English" : "Passer en français"}
                        className="grid h-10 w-10 place-items-center rounded-full border border-blush/40 bg-ivory-light text-[11px] font-extrabold tracking-wider text-accent transition-colors duration-300 hover:border-blush"
                    >
                        {lang === "fr" ? "EN" : "FR"}
                    </button>
                    <button
                        data-testid="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={night ? "Passer en mode jour" : "Passer en mode nuit"}
                        className="grid h-10 w-10 place-items-center rounded-full border border-blush/40 bg-ivory-light text-accent transition-colors duration-300 hover:border-blush"
                    >
                        {night ? <Sun size={17} /> : <Moon size={17} />}
                    </button>
                    <Link
                        to="/contact"
                        data-testid="nav-cta-contact"
                        className="hidden shrink-0 whitespace-nowrap rounded-full bg-wine px-4 py-2.5 text-sm font-bold text-bone transition-all duration-300 hover:scale-[1.04] hover:bg-wine-hover sm:inline-flex"
                    >
                        {t("Me contacter")}
                    </Link>
                    <button
                        data-testid="mobile-menu-button"
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Menu"
                        className="grid h-10 w-10 place-items-center rounded-full border border-blush/40 bg-ivory-light text-accent lg:hidden"
                    >
                        {open ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
                <AnimatePresence>
                    {open && (
                        <motion.div
                            data-testid="mobile-menu"
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-x-0 top-[calc(100%+8px)] rounded-3xl border border-blush/30 bg-ivory-light/95 p-4 shadow-[0_24px_60px_-20px_rgba(74,14,23,0.3)] backdrop-blur-xl lg:hidden"
                        >
                            {LINKS.map((l, i) => (
                                <motion.div
                                    key={l.to}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 + i * 0.05 }}
                                >
                                    <NavLink
                                        to={l.to}
                                        end={l.to === "/"}
                                        className={({ isActive }) =>
                                            `flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg font-bold ${
                                                isActive ? "bg-blush-soft text-accent" : "text-ink"
                                            }`
                                        }
                                    >
                                        {t(l.label)}
                                        <ArrowUpRight size={18} className="text-blush" />
                                    </NavLink>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}

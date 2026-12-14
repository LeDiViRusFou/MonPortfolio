import { useState } from "react";
import { t } from "@/i18n";
import axios from "axios";
import { toast } from "sonner";
import { Download, Mail, MapPin, Phone, Send, ExternalLink, Camera, Navigation } from "lucide-react";
import { PROFILE } from "@/data/site";
import { Reveal } from "@/components/deco";
import { IllustratedHeading, Flourish } from "@/components/Illustrations";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const OPPORTUNITIES = ["Stage de 5 mois", "Alternance 3e année", "Stage + alternance", "Autre échange"];

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", opportunity: OPPORTUNITIES[0], message: "" });
    const [sending, setSending] = useState(false);

    const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        if (sending) return;
        setSending(true);
        try {
            await axios.post(`${API}/contact`, form);
            toast.success(t("Message envoyé ! Je vous réponds très vite."), { data: { testid: "contact-success-toast" } });
            setForm({ name: "", email: "", opportunity: OPPORTUNITIES[0], message: "" });
        } catch (err) {
            const detail = err?.response?.data?.detail;
            toast.error(typeof detail === "string" ? detail : t("Le message n'a pas pu partir. Réessayez dans un instant."));
        } finally {
            setSending(false);
        }
    };

    const direct = [
        { icon: Mail, label: "E-mail", value: PROFILE.contact.email || "[votre e-mail à compléter]", href: PROFILE.contact.email ? `mailto:${PROFILE.contact.email}` : null, testid: "contact-direct-email" },
        { icon: Phone, label: "Téléphone", value: PROFILE.contact.phone || "[à compléter]", href: PROFILE.contact.phone ? `tel:${PROFILE.contact.phoneHref}` : null, testid: "contact-direct-phone" },
        { icon: ExternalLink, label: "LinkedIn", value: PROFILE.contact.linkedin ? "linkedin.com/in/clement-faillet-turon" : "[à compléter]", href: PROFILE.contact.linkedin, testid: "contact-direct-linkedin" },
        { icon: MapPin, label: "Localisation", value: PROFILE.contact.location, href: null, testid: "contact-direct-location" },
        { icon: Navigation, label: "Mobilité", value: PROFILE.contact.mobility, href: null, testid: "contact-direct-mobility" },
        { icon: Camera, label: "Instagram", value: PROFILE.contact.instagramHandle, href: PROFILE.contact.instagram, testid: "contact-direct-instagram" },
    ];

    return (
        <div data-testid="page-contact" className="px-5 pb-24 pt-32 sm:px-8 lg:pt-40">
            <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <Reveal>
                        <IllustratedHeading motif="heart">
                            <p className="inline-flex items-center gap-2 rounded-full border border-blush/40 bg-ivory-light px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                                <Flourish size={12} className="text-blush" /> Contact
                            </p>
                            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
                                {t("Écrivez-moi,")} <span className="font-serif italic font-semibold tracking-normal pr-[0.08em]">{t("vraiment")}</span>.
                            </h1>
                            <p className="mt-5 text-base leading-relaxed text-smoke">
                                {t("Pour un stage de cinq mois, une alternance en 3e année ou juste pour parler e-commerce autour d'un café. Le formulaire arrive directement chez moi, je réponds à tout.")}
                            </p>
                        </IllustratedHeading>
                    </Reveal>
                    <Reveal delay={0.15} className="mt-10 space-y-4">
                        {direct.map((d) => (
                            <div key={d.label} data-testid={d.testid} className="flex items-center gap-4 rounded-2xl border border-ivory-border bg-ivory-light p-4">
                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush-soft text-accent">
                                    <d.icon size={16} />
                                </span>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blush">{t(d.label)}</p>
                                    {d.href ? (
                                        <a href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-sm font-semibold text-ink link-underline">
                                            {d.value}
                                        </a>
                                    ) : (
                                        <p className="text-sm font-semibold text-ink">{d.value}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                        <a
                            href={PROFILE.cvUrl}
                            download
                            data-testid="contact-cv-download"
                            className="flex items-center gap-4 rounded-2xl bg-wine p-4 text-bone transition-all duration-300 hover:scale-[1.01]"
                        >
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush text-accent">
                                <Download size={16} />
                            </span>
                            <span>
                                <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-blush-light">{t("Pour aller plus vite")}</span>
                                <span className="text-sm font-semibold">{t("Télécharger mon CV")}</span>
                            </span>
                        </a>
                    </Reveal>
                </div>

                <Reveal delay={0.2} className="lg:col-span-7">
                    <form
                        onSubmit={submit}
                        data-testid="contact-form"
                        className="img-frame rounded-[2rem] bg-ivory-light p-7 sm:p-10"
                    >
                        <div className="grid gap-6 sm:grid-cols-2">
                            <label className="block">
                                <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{t("Votre nom / entreprise")}</span>
                                <input
                                    data-testid="contact-name-input"
                                    type="text"
                                    required
                                    minLength={2}
                                    value={form.name}
                                    onChange={set("name")}
                                    placeholder="Marie Dupont (Agence Exemple)"
                                    className="mt-2 w-full rounded-2xl border border-ivory-border bg-ivory px-4 py-3.5 text-sm text-ink outline-none transition-colors placeholder:text-smoke/50 focus:border-blush"
                                />
                            </label>
                            <label className="block">
                                <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{t("Votre e-mail")}</span>
                                <input
                                    data-testid="contact-email-input"
                                    type="email"
                                    required
                                    value={form.email}
                                    onChange={set("email")}
                                    placeholder="marie@exemple.fr"
                                    className="mt-2 w-full rounded-2xl border border-ivory-border bg-ivory px-4 py-3.5 text-sm text-ink outline-none transition-colors placeholder:text-smoke/50 focus:border-blush"
                                />
                            </label>
                        </div>
                        <label className="mt-6 block">
                            <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{t("Vous me contactez pour")}</span>
                            <select
                                data-testid="contact-opportunity-select"
                                value={form.opportunity}
                                onChange={set("opportunity")}
                                className="mt-2 w-full appearance-none rounded-2xl border border-ivory-border bg-ivory px-4 py-3.5 text-sm font-semibold text-ink outline-none transition-colors focus:border-blush"
                            >
                                {OPPORTUNITIES.map((o) => (
                                    <option key={o} value={o}>
                                        {t(o)}
                                    </option>
                                ))}
                            </select>
                        </label>
                        <label className="mt-6 block">
                            <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{t("Votre message")}</span>
                            <textarea
                                data-testid="contact-message-input"
                                required
                                minLength={10}
                                rows={6}
                                value={form.message}
                                onChange={set("message")}
                                placeholder={t("Dites-moi tout : l'équipe, la mission, le rythme…")}
                                className="mt-2 w-full resize-none rounded-2xl border border-ivory-border bg-ivory px-4 py-3.5 text-sm text-ink outline-none transition-colors placeholder:text-smoke/50 focus:border-blush"
                            />
                        </label>
                        <button
                            type="submit"
                            disabled={sending}
                            data-testid="contact-submit-button"
                            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wine px-8 py-4 text-sm font-bold text-bone transition-all duration-300 hover:scale-[1.01] hover:bg-wine-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                        >
                            {sending ? t("Envoi en cours…") : t("Envoyer le message")} <Send size={15} />
                        </button>
                        <p className="mt-4 text-xs leading-relaxed text-smoke">
                            {t("Vos coordonnées ne servent qu'à vous répondre. Elles ne sont ni partagées ni revendues.")}
                        </p>
                    </form>
                </Reveal>
            </div>
        </div>
    );
}

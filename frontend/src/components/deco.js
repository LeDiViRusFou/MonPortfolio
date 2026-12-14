import { motion } from "framer-motion";
import { Flourish } from "@/components/Illustrations";

export const Sticker = ({ children, className = "", rotate = "-3deg" }) => (
    <span className={`sticker animate-float ${className}`} style={{ "--rot": rotate }}>
        {children}
    </span>
);

export const Reveal = ({ children, delay = 0, y = 28, className = "", once = true }) => (
    <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once, amount: 0.15 }}
        transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
        {children}
    </motion.div>
);

export const MaskedLines = ({ lines, className = "", lineClassName = "" }) => (
    <span className={className} aria-label={lines.map((l) => l.text).join(" ")}>
        {lines.map((line, i) => (
            <span key={i} className={`block overflow-hidden pb-[0.12em] pr-[0.12em] -mb-[0.06em] ${line.serif ? "leading-[1.15]" : ""} ${lineClassName}`}>
                <motion.span
                    className={`block ${line.serif ? "font-serif italic font-medium tracking-normal" : ""}`}
                    initial={{ y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.95, delay: 0.15 + i * 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                    {line.text}
                </motion.span>
            </span>
        ))}
    </span>
);

export const SectionHead = ({ kicker, title, children, className = "" }) => (
    <Reveal className={`max-w-2xl ${className}`}>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
            <Flourish size={13} className="text-blush" /> {kicker}
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
            {title}
        </h2>
        {children ? <div className="mt-4 text-base leading-relaxed text-smoke">{children}</div> : null}
    </Reveal>
);

export const Pill = ({ children, className = "", ...props }) => (
    <a
        className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] ${className}`}
        {...props}
    >
        {children}
    </a>
);

export const ButtonPrimary = ({ children, className = "", ...props }) => (
    <button
        className={`group inline-flex items-center justify-center gap-2 rounded-full bg-wine px-7 py-3.5 text-sm font-bold text-bone shadow-[0_14px_30px_-12px_rgba(74,14,23,0.5)] transition-all duration-300 hover:scale-[1.03] hover:bg-wine-hover active:scale-[0.97] ${className}`}
        {...props}
    >
        {children}
    </button>
);

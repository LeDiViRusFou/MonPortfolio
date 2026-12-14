import { motion } from "framer-motion";
import { getLang } from "@/i18n";

const PTS = {
    cf: { x: 270, y: 250, fr: "Clermont-Ferrand", en: "Clermont-Ferrand", note: { fr: "chez moi", en: "home" } },
    dub: { x: 150, y: 70, fr: "Dublin", en: "Dublin", note: { fr: "mai 2026", en: "May 2026" } },
    lis: { x: 70, y: 335, fr: "Lisbonne", en: "Lisbon", note: { fr: "oct. à nov. 2026", en: "Oct. to Nov. 2026" } },
};

const arc = (a, b, lift) => `M${a.x} ${a.y} Q ${(a.x + b.x) / 2 - lift} ${(a.y + b.y) / 2 - lift} ${b.x} ${b.y}`;

export default function TravelMap() {
    const l = getLang();
    return (
        <div data-testid="travel-map" className="img-frame relative mt-12 overflow-hidden rounded-[2rem] bg-ivory-light">
            <div className="dotted-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <svg viewBox="0 0 470 400" className="relative mx-auto block h-auto w-full max-w-xl" role="img" aria-label="Clermont-Ferrand, Dublin et Lisbonne">
                {/* stylised land masses */}
                <path d="M118 40 C 140 20, 178 30, 182 62 C 186 96, 150 112, 128 100 C 104 88, 100 58, 118 40 Z" fill="rgb(var(--c-blush) / 0.18)" />
                <path d="M210 130 C 260 110, 340 120, 372 160 C 398 200, 380 262, 352 300 C 320 340, 262 350, 220 326 C 186 306, 150 300, 120 290 C 80 278, 40 300, 38 340 C 36 372, 70 388, 104 380 C 150 368, 170 340, 200 330 C 170 300, 180 250, 196 200 C 200 170, 196 144, 210 130 Z" fill="rgb(var(--c-blush) / 0.18)" />
                {[[PTS.cf, PTS.dub, 40], [PTS.cf, PTS.lis, 60]].map(([a, b, lift], i) => (
                    <motion.path
                        key={i}
                        d={arc(a, b, lift)}
                        fill="none"
                        stroke="rgb(var(--c-wine))"
                        strokeWidth="2.2"
                        strokeDasharray="6 7"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1.4, delay: 0.3 + i * 0.4, ease: [0.16, 1, 0.3, 1] }}
                    />
                ))}
                {Object.entries(PTS).map(([k, p], i) => (
                    <motion.g key={k} initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.25 }} style={{ transformOrigin: `${p.x}px ${p.y}px` }}>
                        <circle cx={p.x} cy={p.y} r={k === "cf" ? 11 : 8} fill="rgb(var(--c-wine))" />
                        <circle cx={p.x} cy={p.y} r={k === "cf" ? 4.5 : 3.2} fill="rgb(var(--c-blush-light))" />
                        <text x={k === "cf" ? p.x : p.x + 16} y={k === "cf" ? p.y + 32 : p.y - 14} textAnchor={k === "cf" ? "middle" : "start"} className="font-display" fontSize="15" fontWeight="800" fill="rgb(var(--c-ink))">
                            {p[l] || p.fr}
                        </text>
                        <text x={k === "cf" ? p.x : p.x + 16} y={k === "cf" ? p.y + 48 : p.y + 4} textAnchor={k === "cf" ? "middle" : "start"} fontSize="11" fontStyle="italic" fill="rgb(var(--c-smoke))" fontFamily="Playfair Display, serif">
                            {p.note[l] || p.note.fr}
                        </text>
                    </motion.g>
                ))}
            </svg>
        </div>
    );
}

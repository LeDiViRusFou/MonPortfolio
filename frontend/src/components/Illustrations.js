import "./illustrations.css";

export function Illustration({ motif, className = "" }) {
    return <span aria-hidden="true" className={`illustration illustration--${motif} ${className}`} />;
}

export function Flourish({ motif = "flower", size = 16, className = "" }) {
    return (
        <span
            aria-hidden="true"
            className={`flourish flourish--${motif} ${className}`}
            style={{ fontSize: size }}
        />
    );
}

export function IllustratedHeading({ motif, children }) {
    return (
        <div className="illustrated-heading">
            <div className="min-w-0">{children}</div>
            <Illustration motif={motif} className="illustrated-heading__art" />
        </div>
    );
}

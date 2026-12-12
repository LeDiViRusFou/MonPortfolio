/** @type {import('tailwindcss').Config} */
module.exports = {
    blocklist: ["overline"],
    darkMode: ["class"],
    content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    theme: {
        extend: {
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 4px)",
                sm: "calc(var(--radius) - 8px)",
            },
            colors: {
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                ivory: {
                    DEFAULT: "rgb(var(--c-ivory) / <alpha-value>)",
                    light: "rgb(var(--c-ivory-light) / <alpha-value>)",
                    card: "rgb(var(--c-ivory-card) / <alpha-value>)",
                    border: "rgb(var(--c-ivory-border) / <alpha-value>)",
                },
                blush: {
                    DEFAULT: "rgb(var(--c-blush) / <alpha-value>)",
                    light: "rgb(var(--c-blush-light) / <alpha-value>)",
                    soft: "rgb(var(--c-blush-soft) / <alpha-value>)",
                },
                wine: {
                    DEFAULT: "rgb(var(--c-wine) / <alpha-value>)",
                    dark: "rgb(var(--c-wine-dark) / <alpha-value>)",
                    hover: "rgb(var(--c-wine-hover) / <alpha-value>)",
                },
                ink: "rgb(var(--c-ink) / <alpha-value>)",
                smoke: "rgb(var(--c-smoke) / <alpha-value>)",
                pearl: "rgb(var(--c-pearl) / <alpha-value>)",
                bone: "rgb(var(--c-bone) / <alpha-value>)",
                accent: "rgb(var(--c-accent) / <alpha-value>)",
            },
            fontFamily: {
                display: ["Syne", "sans-serif"],
                serif: ['"Playfair Display"', "Georgia", "serif"],
                body: ['"Plus Jakarta Sans"', "sans-serif"],
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};

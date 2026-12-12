import { useEffect, useState, Component } from "react";
import { LangContext, getLang, switchLang } from "@/i18n";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "@/components/ui/sonner";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Projects from "@/pages/Projects";
import ProjectDetail from "@/pages/ProjectDetail";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";
import WhyMe from "@/pages/WhyMe";
import Voyages from "@/pages/Voyages";
import QuiJeSuis from "@/pages/QuiJeSuis";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { err: false };
    }
    static getDerivedStateFromError() {
        return { err: true };
    }
    render() {
        if (this.state.err) {
            return (
                <div className="grid min-h-screen place-items-center bg-ivory px-6 text-center font-body text-ink">
                    <div>
                        <h1 className="font-display text-2xl font-bold">Oups, une erreur est survenue</h1>
                        <p className="mt-2 text-smoke">Rechargez la page pour continuer la visite.</p>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

function LenisRoot() {
    const { pathname } = useLocation();
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
        window.__lenis = lenis;
        let rafId;
        const raf = (t) => {
            lenis.raf(t);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
            window.__lenis = null;
        };
    }, []);
    useEffect(() => {
        if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function App() {
    const [lang, setLangState] = useState(getLang());
    const setLang = (l) => {
        switchLang(l);
        setLangState(l);
    };
    return (
        <ErrorBoundary>
          <LangContext.Provider value={{ lang, setLang }}>
            <BrowserRouter key={lang}>
                <LenisRoot />
                <Nav />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/projets" element={<Projects />} />
                        <Route path="/projets/:slug" element={<ProjectDetail />} />
                        <Route path="/a-propos" element={<About />} />
                        <Route path="/galerie" element={<Gallery />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/pourquoi-moi" element={<WhyMe />} />
                        <Route path="/voyages" element={<Voyages />} />
                        <Route path="/qui-je-suis" element={<QuiJeSuis />} />
                        <Route path="*" element={<Home />} />
                    </Routes>
                </main>
                <Footer />
                <Toaster position="bottom-right" richColors />
            </BrowserRouter>
          </LangContext.Provider>
            <div className="grain" aria-hidden="true" />
        </ErrorBoundary>
    );
}

export default App;

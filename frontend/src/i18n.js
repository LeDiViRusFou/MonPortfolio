import { createContext, useContext } from "react";
import { applyLang } from "@/data/site";

const read = () => {
    try {
        return localStorage.getItem("cft-lang") === "en" ? "en" : "fr";
    } catch (e) {
        return "fr";
    }
};

let current = read();
applyLang(current);
if (typeof document !== "undefined") document.documentElement.lang = current;

export const getLang = () => current;

export const switchLang = (lang) => {
    current = lang;
    applyLang(lang);
    document.documentElement.lang = lang;
    try {
        localStorage.setItem("cft-lang", lang);
    } catch (e) {}
};

export const LangContext = createContext({ lang: current, setLang: () => {} });
export const useLang = () => useContext(LangContext);

export const t = (fr) => (current === "en" ? DICT[fr] ?? fr : fr);

const DICT = {
    "Ce que je fais": "What I do",
    "De la stratégie à l’image, voici ce que j’aime construire et la suite que je cherche.": "From strategy to visuals, here is what I like to make and what I am looking for next.",
    "Construire une marque": "Building a brand",
    "Avec Songes Câlins, je crée l’identité de ma boutique Shopify, je pilote le site et je travaille sur son acquisition.": "At Songes Câlins, I create the brand identity, run the Shopify store and work on customer acquisition.",
    "Découvrir Songes Câlins": "Discover Songes Câlins",
    "Photo et vidéo": "Photography and video",
    "De la prise de vue au montage, je crée des visuels pour des marques et pour mes projets personnels.": "From shooting to editing, I create visuals for brands and for my personal projects.",
    "Parcourir la galerie": "Browse the gallery",
    "Comprendre avant de créer": "Research before design",
    "Stratégie de communication, UX, personas et analyse de données. Mes études de cas montrent comment je passe de la recherche à l’action.": "Communication strategy, UX, personas and data analysis. My case studies show how I turn research into action.",
    "Voir mes études de cas": "See my case studies",
    "Stage et alternance": "Internship and work-study",
    "Je cherche un stage de cinq mois en marketing digital ou en e-commerce, puis une alternance pour ma troisième année.": "I am looking for a five-month internship in digital marketing or e-commerce, followed by a work-study placement in my third year.",
    "Parlons-en": "Let's talk",
    Voyages: "Travels",
    "Qui je suis ?": "Who am I?",
    "Le Sancy": "The Sancy",
    "Street art": "Street art",
    "Un aventurier, un photographe,": "An adventurer, a photographer,",
    "un amoureux de la vie.": "in love with life.",
    "Montagne, escalade, photo, voyages, voitures… et la timidité que j'ai appris à transformer en force.": "Mountains, climbing, photography, travel, cars… and the shyness I learned to turn into strength.",
    "Découvrir qui je suis": "Find out who I am",
    "Apprendre ailleurs,": "Learning elsewhere,",
    "en vrai": "for real",
    "Un séjour d'études, une summer school, deux cultures et beaucoup de photos. Cliquez pour agrandir.": "A study exchange, a summer school, two cultures and a lot of photos. Click to enlarge.",
    "Ils en parlent": "In their words",
    "Mes vidéos, en un coup d'œil.": "My videos, at a glance.",
    "Tournage, montage, prise de parole : faites défiler.": "Filming, editing, public speaking: scroll through.",
    "Vidéo précédente": "Previous video",
    "Vidéo suivante": "Next video",
    "Lire la vidéo": "Play video",
    "Reels, TikTok & YouTube Shorts: bootcamp Bachelor 1": "Reels, TikTok & YouTube Shorts: Bachelor year 1 bootcamp",
    "Pourquoi moi": "Why me",
    Accueil: "Home",
    Projets: "Projects",
    "À propos": "About",
    Galerie: "Gallery",
    Contact: "Contact",
    "Stage & alternance": "Internship & work-study",
    "Me contacter": "Get in touch",
    Discutons: "Let's talk",
    "Un stage de 5 mois, une alternance ou juste un café pour parler e-commerce ?": "A 5-month internship, a work-study placement or just a coffee to talk e-commerce?",
    "M'écrire": "Write to me",
    "Télécharger mon CV": "Download my CV",
    "Télécharger le CV": "Download the CV",
    "Me trouver": "Find me",
    "Le site": "The site",
    "Mon projet": "My project",
    "Des veilleuses pleines de tendresse pour les rituels du soir des bébés et enfants.": "Tender night lights for the bedtime rituals of babies and children.",
    "Conçu avec passion.": "Designed with passion.",
    "Haut de page": "Back to top",
    "Explorer mes projets": "Explore my projects",
    "Fondateur de Songes Câlins": "Founder of Songes Câlins",
    "Stage 5 mois · Alternance": "5-month internship · Work-study",
    "Projet personnel · E-commerce": "Personal project · E-commerce",
    "Ma boutique en ligne de veilleuses pour bébés et enfants : lapin, licorne ou tortue, un petit compagnon lumineux qui prend place dans le rituel du soir. Je l'ai construite de A à Z, du choix des modèles au service client.":
        "My online store of night lights for babies and children: bunny, unicorn or turtle, a little glowing companion for the bedtime ritual. I built it from scratch, from choosing the products to customer service.",
    "Une boutique Shopify complète : fiches produits, avis parents, guide de choix": "A complete Shopify store: product pages, parent reviews, buying guide",
    "Un ton tendre et rassurant, pensé pour les parents au moment du coucher": "A tender, reassuring tone, designed for parents at bedtime",
    "Le journal, la FAQ, les retours accompagnés : des détails qui rassurent": "The journal, the FAQ, supported returns: little details that reassure",
    "Des prix clairs, dès 22,99 €": "Clear prices, from €22.99",
    "Visiter songescalins.fr": "Visit songescalins.fr",
    "Lire l'étude de cas": "Read the case study",
    "Trois projets, trois façons de travailler.": "Three projects, three ways of working.",
    "Des stratégies de marque à l'UX terrain : voici ceux par lesquels commencer.": "From brand strategy to field UX: start with these.",
    "Tous les projets": "All projects",
    Disponible: "Available",
    "Ce que je cherche, en clair.": "What I'm looking for, plainly.",
    "Si vous lisez cette page, c'est peut-être que vous cherchez quelqu'un comme moi.": "If you're reading this, maybe you're looking for someone like me.",
    "Mon CV, en un clic": "My CV, in one click",
    "Une page, l'essentiel : mon parcours, mes projets et comment me joindre.": "One page, the essentials: my background, my projects and how to reach me.",
    "Un stage, une alternance, ou juste envie d'échanger ?": "An internship, a work-study placement, or just want to chat?",
    "Écrivez-moi en deux minutes. Je réponds à chaque message.": "Drop me a line. I reply to every message.",
    Vidéo: "Video",
    "La vidéo qui a fait parler du projet.": "The video that got the project noticed.",
    "L'impact": "The impact",
    "Toutes mes vidéos": "All my videos",
    "Bonjour, moi c'est": "Hi, I'm",
    "Moi, fleurs": "Me, flowers",
    "Curieux avant tout": "Curious first",
    "Je préfère tester, regarder ce que disent les chiffres, et refaire mieux la fois d'après.": "I'd rather test, look at what the numbers say, and do better next time.",
    "Le détail qui fait sourire": "The detail that makes you smile",
    "Un bon visuel ou un mot juste valent mieux qu'un long discours. C'est ce qui reste.": "A good visual or the right word beats a long speech. It's what sticks.",
    "Les choses simples, bien faites": "Simple things, done well",
    "Des sites clairs, des messages honnêtes, des prix affichés sans surprise.": "Clear websites, honest messages, prices with no surprises.",
    "Au quotidien": "Day to day",
    "Mes outils de travail.": "My toolkit.",
    "Ce que j'utilise sur mes projets, à l'école et sur Songes Câlins.": "What I use on my projects, at school and for Songes Câlins.",
    "En bref": "In short",
    "Parcours": "Background",
    "D'où je viens, où je vais.": "Where I come from, where I'm going.",
    "Expériences, formation et séjours à l'international.": "Experience, education and study abroad.",
    "Ce que vous trouverez chez moi.": "What you'll find in me.",
    "Un étudiant qui a déjà géré une boutique en entier, une bouille d'idées, et l'envie d'apprendre vite auprès d'une équipe qui fait bien les choses.":
        "A student who has already run a whole store, plenty of ideas, and the drive to learn fast with a team that does things well.",
    "Des projets d'école, un projet à moi,": "School projects, one of my own,",
    "et beaucoup d'apprentissages": "and a lot of learning",
    "Chaque étude de cas raconte ce que j'ai fait, avec qui, et ce que j'en ai retenu. Pas de chiffres inventés : ce qui est écrit s'est vraiment passé.":
        "Each case study tells what I did, with whom, and what I took away. No made-up numbers: everything written really happened.",
    "Le projet": "The project",
    "Ce que j'en retiens": "What I take away",
    "Projet suivant": "Next project",
    "Mes visuels,": "My visuals,",
    "sans filtre": "unfiltered",
    "Mes créations perso, les planches de mes projets d'école et des expérimentations. Songes Câlins a sa propre vitrine dans le site. Cliquez pour agrandir.":
        "My personal work, slides from school projects and experiments. Songes Câlins has its own showcase on the site. Click to enlarge.",
    visuels: "visuals",
    "Côté vidéo": "Video work",
    "Quelques vidéos tournées et montées dans le cadre de mes projets.": "Videos I shot and edited for my projects.",
    "Écrivez-moi,": "Write to me,",
    vraiment: "really",
    "Pour un stage de cinq mois, une alternance en 3e année ou juste pour parler e-commerce autour d'un café. Le formulaire arrive directement chez moi, je réponds à tout.":
        "For a five-month internship, a third-year work-study placement or just to talk e-commerce over coffee. The form lands straight in my inbox, and I answer everything.",
    "E-mail": "Email",
    Téléphone: "Phone",
    Localisation: "Location",
    Mobilité: "Mobility",
    "Pour aller plus vite": "To save time",
    "Votre nom / entreprise": "Your name / company",
    "Votre e-mail": "Your email",
    "Vous me contactez pour": "You're contacting me about",
    "Votre message": "Your message",
    "Envoyer le message": "Send message",
    "Envoi en cours…": "Sending…",
    "Dites-moi tout : l'équipe, la mission, le rythme…": "Tell me everything: the team, the role, the schedule…",
    "Vos coordonnées ne servent qu'à vous répondre. Elles ne sont ni partagées ni revendues.": "Your details are only used to reply. I never share or sell them.",
    "Message envoyé ! Je vous réponds très vite.": "Message sent! I'll get back to you very soon.",
    "Le message n'a pas pu partir. Réessayez dans un instant.": "The message couldn't be sent. Please try again in a moment.",
    "Stage de 5 mois": "5-month internship",
    "Alternance 3e année": "Third-year work-study",
    "Stage + alternance": "Internship + work-study",
    "Autre échange": "Something else",
};

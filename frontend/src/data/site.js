import { EN_OVERRIDES } from "./site.en";

export let PROFILE = {
    firstName: "Clément",
    fullName: "Clément Faillet-Turon",
    role: "Étudiant en 2e année de Bachelor Marketing Digital & E-commerce Management",
    title: "Brand & Content Strategist",
    titleLong: "Brand & Content Strategist — marque, e-commerce, photo & vidéo",
    school: "ESC Clermont",
    heroLines: [
        { text: "Le digital, avec", serif: false },
        { text: "de la tendresse", serif: true },
        { text: "& de l'audace.", serif: false },
    ],
    intro:
        "Je construis des marques, de l'identité visuelle aux photos, vidéos et boutiques en ligne. Étudiant en 2e année de Bachelor Marketing Digital & E-commerce Management à Clermont SB et fondateur de Songes Câlins, je cherche un stage de 5 mois (du 1er avril au 30 août), puis une alternance pour ma 3e année.",
    lookingFor: [
        {
            title: "Un stage de 5 mois",
            desc: "Du 1er avril au 30 août, en marketing digital et e-commerce : en agence, chez une marque ou dans une équipe e-commerce.",
        },
        {
            title: "Une alternance",
            desc: "Pour ma 3e année de Bachelor, à la rentrée prochaine.",
        },
    ],
    cvUrl: "https://customer-assets-rejwkqb3.emergentagent.net/job_clement-portfolio-1--3sengz1o/artifacts/7f808bf466e15fd3_CV%20-%20Cl%C3%A9ment%20Faillet--Turon.pdf",
    // Coordonnées réelles — la localisation reste à compléter
    contact: {
        email: "clement.faillet-turon@student.clermont-sb.fr",
        linkedin: "https://www.linkedin.com/in/clement-faillet-turon",
        phone: "06 49 58 94 13",
        phoneHref: "+33649589413",
        location: "Clermont-Ferrand",
        mobility: "Clermont-Ferrand et alentours, Paris, Biarritz, Bordeaux · permis B et véhiculé",
        instagram: "https://www.instagram.com/clement1519.photos",
        instagramHandle: "@clement1519.photos",
    },
    marquee: [
        "Songes Câlins",
        "E-commerce Shopify",
        "Marketing digital",
        "Stratégie de communication",
        "UX & personas",
        "Analyse de données",
        "Photo & vidéo",
        "Recherche stage — 5 mois",
        "Alternance 3e année",
    ],
    about: [
        "Je suis en 2e année de Bachelor Marketing Digital & E-commerce Management à Clermont SB. Ce qui me plaît dans ce métier, c'est qu'on ne choisit pas entre la créativité et les chiffres : il faut les deux, en même temps.",
        "Je me présente comme Brand & Content Strategist parce que c'est ce que je fais vraiment : construire une marque de bout en bout. Avec Songes Câlins, ma boutique de veilleuses, je pilote le site, l'identité et l'acquisition (SEO, Google Ads, YouTube). Chez Inside Urban, j'ai créé les photos et vidéos Instagram de la boutique. Et derrière l'objectif, la photo reste ma passion — cadrage et composition avant tout.",
        "Côté école, je m'exerce sur de vrais sujets — stratégie de marque, UX, finance, données — avec deux expériences à l'international : un séjour d'études à Dublin et une summer school au Portugal, entièrement en anglais. La suite ? Un stage de 5 mois du 1er avril au 30 août, puis une alternance pour ma 3e année, dans une équipe qui veut qu'on lui propose des idées.",
    ],
    tools: ["Photoshop", "Premiere Pro", "Shopify", "WordPress", "Excel", "Canva", "ChatGPT"],
    timeline: [
        { when: "Depuis mai 2026", what: "Fondateur de Songes Câlins", where: "E-commerce · Clermont-Ferrand" },
        { when: "Juin – août 2026", what: "Vendeur & community manager chez Inside Urban", where: "Photos et vidéos Instagram · +200 % d'interactions par publication en moyenne" },
        { when: "Oct. – nov. 2026", what: "Summer school à Nova School of Business and Economics", where: "Carcavelos, Portugal · marketing, finance, comptabilité, IA, mindfulness — 100 % en anglais" },
        { when: "Mai 2026", what: "Séjour d'études à Dublin School of Business", where: "Dublin, Irlande" },
        { when: "Depuis sept. 2025", what: "Bachelor Digital Marketing & E-Commerce Management", where: "Clermont SB · Clermont-Ferrand" },
        { when: "2024 – 2025", what: "BUT Informatique (1re année)", where: "IUT Clermont · bases en HTML/CSS et programmation" },
    ],
    extras: [
        { label: "Langues", value: "Anglais B2" },
        { label: "Certification", value: "HubSpot — Inbound et marketing de contenu" },
        { label: "Savoir-être", value: "Esprit entrepreneurial, force de proposition, agilité" },
        { label: "Centres d'intérêt", value: "Montagne, callisthénie, photographie : garder un souvenir, créer des visuels à partir de ce qui m'entoure" },
    ],
};

export let VIDEOS = [
    { id: "2EIK4GCWVXg", title: "BDC Teaser", note: "Teaser vidéo" },
    { id: "_tBsjE3Ur44", title: "Présentation Clermont SB", note: "Prise de parole à l'école" },
    { id: "wkoC9rH6XEc", title: "Interview", note: "Présentation face caméra" },
];

export let GALLERY_GROUPS = [
    {
        key: "perso",
        title: "Photo & créations perso",
        note: "Mes photos et expérimentations visuelles — dont les visuels Instagram réalisés pour Inside Urban.",
        items: [
            { src: "/images/crea/moi-fleurs.png", title: "Moi, fleurs" },
            { src: "/images/crea/inside-2.png", title: "Inside Urban — 2" },
            { src: "/images/crea/inside-3.png", title: "Inside Urban — 3" },
            { src: "/images/crea/inside-v1.png", title: "Inside Urban — V1" },
            { src: "/images/crea/poulpe.png", title: "Poulpe coucher de soleil" },
            { src: "/images/crea/chevalus.png", title: "Chevalus maximus" },
            { src: "/images/crea/v2-telephone.png", title: "V2 téléphone" },
        ],
    },
    {
        key: "holy",
        title: "HOLY — Find your flavour",
        note: "Planches du pitch : marché, personas et campagne.",
        items: [
            { src: "/images/projets/holy-1-p1.jpg", title: "HOLY — couverture du pitch" },
            { src: "/images/projets/holy-2-p2.jpg", title: "HOLY — marché & opportunité" },
            { src: "/images/projets/holy-3-p4.jpg", title: "HOLY — la campagne" },
        ],
    },
    {
        key: "san-telmo",
        title: "San Telmo — UX",
        note: "Extraits du dossier : méthode, persona et maquettes.",
        items: [
            { src: "/images/projets/santelmo-1-p1.jpg", title: "San Telmo — couverture du dossier" },
            { src: "/images/projets/santelmo-2-p7.jpg", title: "San Telmo — planche UX" },
            { src: "/images/projets/santelmo-3-p15.jpg", title: "San Telmo — planche UX" },
        ],
    },
    {
        key: "zesthetic",
        title: "Zesthetic",
        note: "Personas, blog, maquette du site et plan réseaux d'une marque de mode en jus de fruits recyclé.",
        items: [
            { src: "/images/projets/zesthetic-1-p1.jpg", title: "Zesthetic — couverture personas" },
            { src: "/images/projets/zesthetic-2-p4.jpg", title: "Zesthetic — planche personas" },
            { src: "/images/projets/zesthetic-blog-1.jpg", title: "Zesthetic — le blog" },
            { src: "/images/projets/zesthetic-site-1.jpg", title: "Zesthetic — maquette du site" },
            { src: "/images/projets/zesthetic-site-2.jpg", title: "Zesthetic — maquette du site, détail" },
            { src: "/images/projets/zesthetic-reseaux-1.jpg", title: "Zesthetic — sur les réseaux" },
            { src: "/images/projets/zesthetic-reseaux-2.jpg", title: "Zesthetic — calendrier de septembre" },
        ],
    },
    {
        key: "cote-formations",
        title: "Côté Formations",
        note: "Le carrousel Instagram de 7 visuels, taillé pour les lycéens.",
        items: [
            { src: "/images/crea/carrousel-1.png", title: "Carrousel — 1" },
            { src: "/images/crea/carrousel-2.png", title: "Carrousel — 2" },
            { src: "/images/crea/carrousel-3.png", title: "Carrousel — 3" },
            { src: "/images/crea/carrousel-4.png", title: "Carrousel — 4" },
            { src: "/images/crea/carrousel-5.png", title: "Carrousel — 5" },
            { src: "/images/crea/carrousel-6.png", title: "Carrousel — 6" },
            { src: "/images/crea/carrousel-7.png", title: "Carrousel — 7" },
        ],
    },
];

export let GALLERY_FILTERS = [
    { key: "tout", label: "Tout" },
    ...GALLERY_GROUPS.map((g) => ({ key: g.key, label: g.title })),
];

export let PROJECTS = [
    {
        slug: "songes-calins",
        title: "Songes Câlins",
        short: "Songes Câlins",
        kicker: "E-commerce · Projet personnel",
        tagline: "Ma boutique de veilleuses pour bébés et enfants, construite de A à Z.",
        tone: null,
        cover: "/images/songes/hero.jpg",
        meta: [
            { label: "Cadre", value: "Projet personnel — depuis mai 2026" },
            { label: "Rôle", value: "Fondateur & gestionnaire e-commerce" },
            { label: "Où", value: "songescalins.fr" },
        ],
        intro: [
            "Songes Câlins, c'est mon projet le plus personnel : une boutique en ligne de veilleuses pour bébés et enfants, lancée en mai 2026. Lapin, licorne ou tortue — chaque veilleuse est un petit compagnon lumineux qui prend place dans le rituel du soir. Je pilote tout : le site marchand, l'identité de marque et l'acquisition.",
        ],
        doing: {
            title: "Ce que j'ai fait",
            items: [
                "La sélection des modèles : silicone doux, LED, rechargeable ou piles — chaque fiche détaille l'alimentation, l'autonomie et les réglages",
                "La boutique Shopify : fiches produits claires, avis de parents, guide « Choisir ma veilleuse », FAQ, livraison et retours accompagnés",
                "Le ton de la marque : de la tendresse et de la rassurance, parce qu'on parle à des parents au moment du coucher",
                "L'acquisition multicanale : SEO, Google Ads et YouTube, puis l'optimisation du tunnel de conversion",
                "L'identité de marque et son univers, jusqu'au journal et à Instagram (@songecalin)",
            ],
        },
        facts: [
            { value: "2 700", label: "visites en deux mois" },
            { value: "300 €", label: "de chiffre d'affaires sur ces deux premiers mois" },
            { value: "3", label: "canaux d'acquisition : SEO, Google Ads, YouTube" },
        ],
        learnings:
            "Tenir une vraie boutique, c'est répondre aux questions des parents, gérer les retours et soigner chaque fiche produit. C'est là que le marketing devient concret.",
        images: [
            { src: "/images/songes/lapin-mignon.jpg", alt: "Veilleuse Lapin Mignon Silicone" },
            { src: "/images/songes/licorne.jpg", alt: "Veilleuse Licorne Silicone LED" },
            { src: "/images/songes/tortue.jpg", alt: "Veilleuse Tortue Tactile Rechargeable" },
            { src: "/images/songes/lapin-etoile.jpg", alt: "Veilleuse Lapin Étoile" },
            { src: "/images/songes/shooting-lapin.jpg", alt: "Shooting — univers lapin" },
            { src: "/images/songes/shooting-tortue.jpg", alt: "Shooting — univers tortue" },
            { src: "/images/songes/shooting-licorne.jpg", alt: "Shooting — univers licorne" },
            { src: "/images/songes/rituel.jpg", alt: "Le rituel du soir avec une veilleuse" },
        ],
        links: [
            { label: "Visiter songescalins.fr", url: "https://songescalins.fr" },
            { label: "@songecalin sur Instagram", url: "https://instagram.com/songecalin" },
        ],
    },
    {
        slug: "holy",
        title: "HOLY — Find your flavour",
        short: "HOLY",
        kicker: "Marketing & stratégie · Académique",
        tagline: "Faire goûter HOLY avant de faire payer : une stratégie d'entrée en France.",
        tone: "wine",
        cover: null,
        meta: [
            { label: "Cadre", value: "Projet académique — ESC Clermont, Marketing & Digital Communication Strategy" },
            { label: "Équipe", value: "Clément, Erwan, Louise & Rayan" },
            { label: "Date", value: "Novembre 2026" },
        ],
        intro: [
            "HOLY est une marque berlinoise de boissons en poudre sans sucre. Avec Erwan, Louise et Rayan, nous avons construit un plan complet pour son arrivée en France. Le vrai obstacle n'est pas le goût : c'est un pot à environ 40 €, avant même d'avoir goûté. Notre réponse s'appelle HOLY Pass.",
        ],
        doing: {
            title: "Ce que nous avons proposé",
            items: [
                "Un diagnostic du marché français des boissons sucrées et sans sucre, et de la position de HOLY (2,5 M+ de clients annoncés, essentiellement en ligne)",
                "Deux personas documentés et sourcés : Léa, étudiante qui veut moins de sucre sans miser 40 €, et Hugo, jeune actif qui joue aux jeux vidéo le soir",
                "HOLY Pass : une app avec un « Flavour Match » qui recommande trois saveurs, une dégustation gratuite sur le campus, puis un abonnement mensuel ou un pot",
                "La campagne « Find your flavour » : voir, matcher, goûter, rejoindre, rester — chaque canal mène au Pass, avec un message simple : « Your flavour. No sugar. No risk. »",
            ],
        },
        facts: [
            { value: "≈ 0,80 €", label: "la boisson, contre 1,50 à 3 € la canette" },
            { value: "5", label: "étapes de parcours retravaillées (voir → rester)" },
            { value: "780 M€", label: "le marché français des boissons énergisantes en 2025" },
        ],
        learnings:
            "Ce projet m'a appris à construire une stratégie qui répond à un vrai obstacle d'achat, pas à un faux problème marketing. Et à sourcer chaque chiffre utilisé.",
        quote: {
            author: "João Filipe Torneiro",
            role: "Enseignant à Nova SBE — cours Marketing & Digital Communication Strategy",
            date: "30 novembre 2026",
            context: "Notre professeur au Portugal a parlé de l'idée de notre équipe — faire goûter HOLY sur le campus — dans un post LinkedIn :",
            text: "What makes someone buy a full-size drink they have never tasted? One of the teams in this class started with exactly that question. Their answer was simple: let people taste it on campus. Then came the harder one: How many tasters would need to become buyers for the idea to make business sense? That is where strategy begins.",
            translation: "Qu'est-ce qui pousse quelqu'un à acheter une boisson qu'il n'a jamais goûtée ? Une des équipes de ce cours est partie de cette question. Leur réponse était simple : faire goûter sur le campus. Puis est venue la plus difficile : combien de testeurs doivent devenir acheteurs pour que l'idée ait du sens économiquement ? C'est là que la stratégie commence.",
            url: "https://www.linkedin.com/posts/joaofilipetorneiro_novasbe-clermontschoolofbusiness-marketingstrategy-activity-7533145350497320962-IBjU",
            cta: "Lire le post sur LinkedIn",
        },
        images: [
            { src: "/images/projets/holy-1-p1.jpg", alt: "HOLY — couverture du pitch" },
            { src: "/images/projets/holy-2-p2.jpg", alt: "HOLY — le marché et l'opportunité" },
            { src: "/images/projets/holy-3-p4.jpg", alt: "HOLY — la campagne Find your flavour" },
        ],
        links: [
            { label: "Voir le rapport final (PDF)", url: "https://drive.google.com/file/d/1foBTjHJjA1l360bXSAMJzZbLubaDn8oU/view" },
            { label: "Le pitch en 5 pages (PDF)", url: "https://drive.google.com/file/d/1rL-k5Pa_m9xWhcknyOnEZ11cZ-br7l-H/view" },
        ],
    },
    {
        slug: "cote-formations",
        title: "Côté Formations",
        short: "Côté Formations",
        kicker: "Marketing & stratégie · Académique",
        tagline: "Donner envie aux 16-18 ans de lire un portail sur l'orientation.",
        tone: "blush",
        cover: "/images/crea/carrousel-1.png",
        meta: [
            { label: "Cadre", value: "Bootcamp d'une semaine — projet 360°, Bachelor 1" },
            { label: "Équipe", value: "Ambre Haon, Clément Faillet-Turon & Erwan Perrin" },
            { label: "Date", value: "8 – 24 avril" },
        ],
        intro: [
            "Pendant trois semaines, avec Ambre et Erwan, nous avons travaillé sur la notoriété de la rubrique « 16-18 ans » de Côté Formations, un portail régional d'information sur l'orientation. Notre diagnostic : un annuaire géant où l'on se perd, une image un peu administrative… et pourtant une vraie valeur d'info locale.",
        ],
        doing: {
            title: "Ce que nous avons livré",
            items: [
                "L'audit SEO et UX du site régional, un benchmark et la carte du parcours utilisateur à partir de deux personas",
                "La définition des cibles, puis une stratégie de communication omnicanale pensée pour un public lycéen",
                "Un carrousel Instagram de 7 visuels, taillés pour être lus en quelques secondes",
                "Des Reels Instagram, des vidéos TikTok et des YouTube Shorts, tournés et montés pour raconter la rubrique autrement",
                "Une stratégie inbound et outbound (Google Ads, chatbot) présentée au jury",
            ],
        },
        facts: [
            { value: "4 000", label: "vues sur les vidéos publiées" },
            { value: "200", label: "mentions J'aime, et le meilleur taux de rétention des projets présentés" },
            { value: "1er", label: "de la classe, avec 17/20" },
        ],
        learnings:
            "J'ai appris à transformer un sujet « sérieux » en contenu que des lycéens ont envie de regarder — et à travailler vite, en équipe de trois.",
        images: [
            { src: "/images/crea/carrousel-1.png", alt: "Carrousel Côté Formations — visuel 1" },
            { src: "/images/crea/carrousel-2.png", alt: "Carrousel Côté Formations — visuel 2" },
            { src: "/images/crea/carrousel-3.png", alt: "Carrousel Côté Formations — visuel 3" },
            { src: "/images/crea/carrousel-4.png", alt: "Carrousel Côté Formations — visuel 4" },
            { src: "/images/crea/carrousel-5.png", alt: "Carrousel Côté Formations — visuel 5" },
            { src: "/images/crea/carrousel-6.png", alt: "Carrousel Côté Formations — visuel 6" },
            { src: "/images/crea/carrousel-7.png", alt: "Carrousel Côté Formations — visuel 7" },
        ],
        links: [
            { label: "Voir la vidéo du projet", url: "https://youtu.be/tmQhigDt9MA" },
            { label: "La présentation complète (PDF)", url: "https://drive.google.com/file/d/1Y6iXJgoVKIh3Y5vkBq4KvzgXmeXm6kfW/view" },
        ],
    },
    {
        slug: "san-telmo",
        title: "San Telmo — Projet UX",
        short: "San Telmo UX",
        kicker: "UX · Académique",
        tagline: "124 réponses, un persona, un parcours client et des maquettes dessinées à la main.",
        tone: "cream",
        cover: null,
        meta: [
            { label: "Cadre", value: "Projet académique — UX/UI design" },
            { label: "Équipe", value: "Clément Faillet-Turon & Ambre Haon" },
            { label: "Date", value: "Février" },
        ],
        intro: [
            "Avec Ambre, nous avons mené une étude UX complète pour San Telmo, une enseigne d'empanadas. Notre règle : pas d'intuition sans preuve. D'abord un questionnaire, puis des interviews, et seulement ensuite les maquettes — dessinées à la main avant de créer le site.",
        ],
        doing: {
            title: "Notre méthode, étape par étape",
            items: [
                "Organisation du projet sur Trello, idées et analyses organisées sur Miro",
                "Un questionnaire qui a récolté 124 réponses sur les habitudes de sortie, la « gourmandise » empanada et l'offre à 12 €",
                "L'analyse des concurrents (faiblesses → forces), complétée par des interviews",
                "Persona et carte du parcours client, puis le prototype d'un site de commande : des wireframes papier aux maquettes Figma, avec un « avatar de faim »",
                "Une maquette fonctionnelle et une stratégie de lancement sur les réseaux sociaux, en méthode agile",
            ],
        },
        facts: [
            { value: "124", label: "réponses au questionnaire" },
            { value: "8", label: "étapes, de l'organisation au site" },
        ],
        learnings:
            "J'ai compris pourquoi on dit que l'UX commence avant l'écran : les 124 réponses ont changé nos idées de départ.",
        images: [
            { src: "/images/projets/santelmo-1-p1.jpg", alt: "San Telmo — couverture du dossier UX" },
            { src: "/images/projets/santelmo-2-p7.jpg", alt: "San Telmo — planche du dossier UX" },
            { src: "/images/projets/santelmo-3-p15.jpg", alt: "San Telmo — planche du dossier UX" },
        ],
        links: [
            { label: "Le dossier UX (PDF)", url: "https://drive.google.com/file/d/1WXNHMFZ6UzkIE7tBA2ccN_t4d74kIY5Y/view" },
        ],
    },
    {
        slug: "zesthetic",
        title: "Zesthetic",
        short: "Zesthetic",
        kicker: "Marketing & stratégie · Académique",
        tagline: "Des vêtements en jus de fruits séché : définir à qui parle une marque de mode upcyclée.",
        tone: "blush",
        cover: null,
        meta: [
            { label: "Cadre", value: "Projet académique — marketing" },
            { label: "Équipe", value: "Mathilde, Clément, Lyn, Eva & Erwan" },
            { label: "Date", value: "Fil rouge des premiers cours de marketing — 2025-2026" },
        ],
        intro: [
            "Zesthetic est une marque de vêtements et d'accessoires fabriqués à partir de jus de fruits séché : des déchets de l'industrie du jus, récupérés puis transformés en matière. Nous avons défini les personnes qui pouvaient devenir de vrais clients — et ce qu'elles attendent vraiment d'une marque responsable.",
        ],
        doing: {
            title: "Ce que nous avons fait",
            items: [
                "L'analyse de la direction artistique, des valeurs et de l'engagement du projet",
                "Deux personas complémentaires : Alice, 31 ans, événementiel à Paris, qui veut de la transparence sans discours moralisateur ; Pierre, 23 ans, étudiant en LEA à Toulouse, qui cherche des pièces sobres avec une histoire",
                "Des recommandations de discours adaptés à chacun, déclinées sur le blog et les réseaux sociaux",
                "Un article de blog sur l'upcycling : transformer les résidus de jus de fruits en fibre textile",
                "La maquette du site : header, carrousel, zone marketing, contenu SEO et éléments de réassurance",
                "Un calendrier de publications pour septembre (Fashion week, rentrée, Journée de la mer…) et le choix des réseaux selon les audiences",
            ],
        },
        facts: [
            { value: "2", label: "personas complémentaires, profils engagés aux raisons différentes" },
            { value: "4", label: "livrables : personas, blog, réseaux, direction artistique" },
        ],
        learnings:
            "Un persona utile n'est pas une fiche de modèle : c'est quelqu'un dont on peut deviner les hésitations avant qu'il n'achète.",
        images: [
            { src: "/images/projets/zesthetic-1-p1.jpg", alt: "Zesthetic — couverture des personas" },
            { src: "/images/projets/zesthetic-2-p4.jpg", alt: "Zesthetic — planche des personas" },
            { src: "/images/projets/zesthetic-blog-1.jpg", alt: "Zesthetic — article de blog" },
            { src: "/images/projets/zesthetic-site-1.jpg", alt: "Zesthetic — maquette du site UNE TABLE" },
            { src: "/images/projets/zesthetic-site-2.jpg", alt: "Zesthetic — maquette du site, détail" },
            { src: "/images/projets/zesthetic-reseaux-1.jpg", alt: "Zesthetic sur les réseaux — couverture" },
            { src: "/images/projets/zesthetic-reseaux-2.jpg", alt: "Zesthetic sur les réseaux — calendrier" },
        ],
        links: [
            { label: "Les personas (PDF)", url: "https://drive.google.com/file/d/13ETTgnnSQC3wC8V3qOZWWdoXu0HzMGvn/view" },
            { label: "Le blog (PDF)", url: "https://drive.google.com/file/d/1m9pfciFSeGb-IB-nDUKgqGTFzQhSAjtK/view" },
            { label: "La maquette du site (PDF)", url: "https://drive.google.com/file/d/1acyFaKFaj0Ybmu_R0TxGKkBR1OvagFiC/view" },
            { label: "Zesthetic sur les réseaux (PDF)", url: "https://drive.google.com/file/d/1s4KnBrpxX2SQ_umi1zJLd63a70RLYtdO/view" },
        ],
    },
    {
        slug: "craft-farmacy",
        title: "Craft Farmacy",
        short: "Craft Farmacy",
        kicker: "Finance & data · Académique",
        tagline: "Faut-il ouvrir un second restaurant farm-to-table à Waterloo ? La décision par les chiffres.",
        tone: "wine",
        cover: null,
        meta: [
            { label: "Cadre", value: "Projet académique — budget & gestion de la performance financière" },
            { label: "Équipe", value: "Louise, Rayan, Clément, Erwan & Ambre" },
            { label: "Date", value: "Novembre" },
        ],
        intro: [
            "Un cas de finance concret : un groupe de restauration farm-to-table envisage un second restaurant à Waterloo, au Canada. Avec Louise, Rayan, Erwan et Ambre, nous avons bâti le budget complet et mis la décision à l'épreuve des chiffres.",
        ],
        doing: {
            title: "Notre travail",
            items: [
                "Le budget d'investissement initial : 501 000 CAD, entièrement financés par 650 000 CAD de fonds propres — aucun emprunt, aucun intérêt",
                "Le compte de résultat prévisionnel sur trois ans et les amortissements, avec des hypothèses prudentes",
                "Marge de sécurité, trésorerie cumulée et provisions : savoir quand le projet devient risqué",
                "Notre recommandation : ouvrir, avec Londres en préféré et Waterloo viable — et 30 000 CAD par an de marketing digital",
            ],
        },
        facts: [
            { value: "501 000 CAD", label: "d'investissement initial" },
            { value: "+105 370 CAD", label: "de résultat net dès la 2e année (scénario Waterloo)" },
            { value: "0", label: "emprunt : 100 % fonds propres" },
        ],
        learnings:
            "J'ai découvert qu'un bon plan marketing tient dans un tableur : sans marge, pas de campagne.",
        images: [],
        links: [
            { label: "La présentation (PDF)", url: "https://drive.google.com/file/d/1-g6pYsQ6Hw9NVRhbQrGw2Py9M4DpBORd/view" },
        ],
    },
    {
        slug: "happyness",
        title: "Happyness",
        short: "Happyness",
        kicker: "Finance & data · Académique",
        tagline: "156 pays, un score de bonheur, six indicateurs : que disent vraiment les chiffres ?",
        tone: "cream",
        cover: null,
        meta: [
            { label: "Cadre", value: "Projet académique — statistiques sur Excel" },
            { label: "Date", value: "Novembre" },
        ],
        intro: [
            "Un projet de statistiques autour de l'édition 2019 du rapport mondial du bonheur : 156 pays, un score de bonheur de 0 à 10 et six indicateurs — PIB par habitant, soutien social, espérance de vie en bonne santé, liberté, générosité et perception de la corruption.",
        ],
        doing: {
            title: "Ce que nous avons analysé",
            items: [
                "La distribution des scores de bonheur entre pays et régions",
                "La comparaison d'indicateurs, avec des groupes créés sur mesure (score group, GDP group)",
                "La relation score / PIB, mise en regard de la relation PIB / liberté",
                "Un modèle de prédiction simple, présenté à l'oral à partir de nos tableaux et graphiques Excel",
            ],
        },
        facts: [
            { value: "156", label: "pays et régions analysés" },
            { value: "9", label: "variables dans la base de données" },
            { value: "6", label: "indicateurs comparés au score de bonheur" },
        ],
        learnings:
            "Bien décrire une donnée avant de vouloir la prédire : c'est la leçon que je garde de ce projet.",
        images: [],
        links: [],
    },
    {
        slug: "bitcoin-eth",
        title: "BTC & ETH",
        short: "BTC & ETH",
        kicker: "Finance & data · Académique",
        tagline: "Suivre et comparer les cours du bitcoin et de l'éther sur Excel.",
        tone: "wine",
        cover: null,
        meta: [
            { label: "Cadre", value: "Projet académique — analyse de données" },
            { label: "Date", value: "Janvier 2026" },
        ],
        intro: [
            "Une analyse Excel autour des cours du bitcoin et de l'éther : suivre deux actifs, comparer leurs variations et présenter les chiffres clairement.",
        ],
        doing: {
            title: "Ce que contient le fichier",
            items: [
                "Le suivi des cours du BTC et de l'ETH dans un classeur Excel",
                "Des graphiques de comparaison entre les deux actifs",
            ],
        },
        facts: [{ value: "2", label: "actifs suivis : bitcoin & éther" }],
        learnings: "",
        images: [],
        links: [],
        placeholderNote:
            "Contenu détaillé à compléter : période analysée, méthodes utilisées et enseignements. Clément peut enrichir cette étude de cas à tout moment.",
    },
];

export let PROJECT_FILTERS = [
    { key: "tous", label: "Tous les projets" },
    { key: "ecommerce", label: "E-commerce" },
    { key: "marketing", label: "Marketing & stratégie" },
    { key: "ux", label: "UX" },
    { key: "data", label: "Finance & data" },
];

export const PROJECT_CATEGORY_KEY = {
    "songes-calins": "ecommerce",
    holy: "marketing",
    "cote-formations": "marketing",
    zesthetic: "marketing",
    "san-telmo": "ux",
    "craft-farmacy": "data",
    happyness: "data",
    "bitcoin-eth": "data",
};

export const HOME_PROJECTS = ["holy", "cote-formations", "san-telmo"];

export let FEATURED_VIDEO = {
    id: "tmQhigDt9MA",
    title: "Côté Formations — la vidéo du projet",
    text: "Pendant un bootcamp d'une semaine, nous avons tourné et monté des Reels, des TikTok et des YouTube Shorts pour faire connaître la rubrique « 16-18 ans » de Côté Formations auprès des lycéens.",
    impact: [
        { value: "4 000", label: "vues" },
        { value: "200", label: "mentions J'aime" },
        { value: "N°1", label: "meilleur taux de rétention des projets présentés" },
        { value: "17/20", label: "projet classé 1er de la classe" },
    ],
};

const merge = (base, over) => {
    if (over === undefined) return base;
    if (Array.isArray(base)) return base.map((b, i) => merge(b, Array.isArray(over) ? over[i] : undefined));
    if (base && typeof base === "object") {
        const out = { ...base };
        Object.keys(over || {}).forEach((k) => (out[k] = k in base ? merge(base[k], over[k]) : over[k]));
        return out;
    }
    return over;
};



const FR = { PROFILE, VIDEOS, GALLERY_GROUPS, PROJECTS, PROJECT_FILTERS, FEATURED_VIDEO };

export function applyLang(lang) {
    VOYAGES = lang === "en" ? FR_V.map((v) => merge(v, EN_OVERRIDES.VOYAGES[v.key])) : FR_V;
    if (lang !== "en") {
        ({ PROFILE, VIDEOS, GALLERY_GROUPS, PROJECTS, PROJECT_FILTERS, FEATURED_VIDEO } = FR);
        GALLERY_FILTERS = [{ key: "tout", label: "Tout" }, ...GALLERY_GROUPS.map((g) => ({ key: g.key, label: g.title }))];
        return;
    }
    const o = EN_OVERRIDES;
    PROFILE = merge(FR.PROFILE, o.PROFILE);
    VIDEOS = merge(FR.VIDEOS, o.VIDEOS);
    FEATURED_VIDEO = merge(FR.FEATURED_VIDEO, o.FEATURED_VIDEO);
    PROJECT_FILTERS = merge(FR.PROJECT_FILTERS, o.PROJECT_FILTERS);
    PROJECTS = FR.PROJECTS.map((p) => merge(p, o.PROJECTS[p.slug]));
    GALLERY_GROUPS = FR.GALLERY_GROUPS.map((g) => merge(g, o.GALLERY_GROUPS[g.key]));
    GALLERY_FILTERS = [{ key: "tout", label: "All" }, ...GALLERY_GROUPS.map((g) => ({ key: g.key, label: g.title }))];
}

const V = "/images/voyages";
export let VOYAGES = [
    {
        key: "dublin",
        city: "Dublin",
        country: "Irlande",
        when: "Mai 2026",
        school: "Dublin Business School",
        text: [
            "Un mois d'études à Dublin Business School, en anglais du matin au soir. Les cours, oui — mais aussi tout ce qu'il y a autour : la musique live dans les pubs, les rues pleines de couleurs, les falaises à deux pas de la ville.",
            "J'ai adoré la culture irlandaise : des gens chaleureux, une ville où l'on parle facilement avec des inconnus, et une vraie énergie tech avec la visite des bureaux de LinkedIn.",
        ],
        photos: [
            { src: `${V}/dublin-8.jpg`, caption: "Avec Oscar Wilde, à Merrion Square" },
            { src: `${V}/dublin-11.jpg`, caption: "Dublin, en grand" },
            { src: `${V}/dublin-4.jpg`, caption: "Musique live au Temple Bar" },
            { src: `${V}/dublin-6.jpg`, caption: "Dans les bureaux de LinkedIn" },
            { src: `${V}/dublin-9.jpg`, caption: "Les falaises, côté mer" },
            { src: `${V}/dublin-10.jpg`, caption: "Une distillerie de whiskey" },
        ],
    },
    {
        key: "portugal",
        city: "Lisbonne",
        country: "Portugal",
        when: "Octobre – novembre 2026",
        school: "Summer school — Nova School of Business and Economics",
        text: [
            "Deux mois de summer school à Nova SBE, à Carcavelos, entièrement en anglais. Au programme : du marketing, mais aussi de la comptabilité, de la finance, du marketing et de l'IA, du mindfulness, de l'anglais… C'est là qu'est né notre projet HOLY, défendu devant la classe en dix minutes et cinq slides.",
            "Entre deux cours : Lisbonne, ses rues pavées, le Padrão dos Descobrimentos, le palais de Pena à Sintra et l'océan à deux pas du campus. J'ai aimé la douceur de vivre portugaise et la façon dont on y prend le temps.",
        ],
        photos: [
            { src: `${V}/lisbonne-13.jpg`, caption: "À la barre, en mer" },
            { src: `${V}/lisbonne-12.jpg`, caption: "Le campus de Nova SBE" },
            { src: `${V}/lisbonne-2.jpg`, caption: "Le Padrão dos Descobrimentos" },
            { src: `${V}/lisbonne-10.jpg`, caption: "Le palais de Pena, à Sintra" },
            { src: `${V}/lisbonne-9.jpg`, caption: "Lisbonne à la tombée du jour" },
            { src: `${V}/lisbonne-8.jpg`, caption: "L'eau claire de la côte" },
        ],
    },
];

const FR_V = VOYAGES;

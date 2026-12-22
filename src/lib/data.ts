/**
 * Contenu centralisé du portfolio de Marc NOUGBOAKIN.
 * Toutes les informations sont modifiables ici en un seul endroit.
 * Règles : aucune coordonnée, date, diplôme ni réalisation inventée.
 */

export const siteConfig = {
  name: "Marc NOUGBOAKIN",
  shortName: "Marc",
  tagline: "Enseignant | Musicien | Maître de cérémonie",
  badge: "Au service de l'éducation et de la culture",
  heroTitle: "Enseignant, artiste et passionné de transmission.",
  heroIntro:
    "Bonjour, je suis Marc NOUGBOAKIN. Je mets mon expérience au service de l'éducation, de la musique, de la culture et de l'épanouissement des jeunes générations.",
  heroCta: "Découvrir mon parcours",
  // Coordonnées réelles fournies par Marc
  email: "marcherochampion@gmail.com",
  whatsapp: "22967715779", // format international sans « + » pour wa.me
  whatsappDisplay: "+229 67 71 57 79",
  location: "Bénin",
  // Réseaux sociaux configurables (laisser vide pour masquer l'icône)
  socials: {
    facebook: "https://www.facebook.com/marc.champion.792",
    linkedin: "",
    instagram: "",
    youtube: "",
    whatsapp: "https://wa.me/22967715779",
    tiktok: "https://www.tiktok.com/@chantre_marc_champion",
  },
};

export type Activity = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  caption: string;
  tags: string[];
  gradient: string;
  /** true si l'image est une véritable photographie de Marc (et non une illustration). */
  isRealPhoto?: boolean;
};

export const activityCategories = [
  "Tous",
  "Éducation",
  "Culture & Musique",
  "Événementiel",
  "Entrepreneuriat",
];

export const activities: Activity[] = [
  {
    id: "enseignement",
    title: "Enseignement",
    category: "Éducation",
    description:
      "Cours d'ICMS et de Religion : transmettre les connaissances, guider les apprenants et donner du sens à leur parcours éducatif.",
    image: "/images/act-enseignement.png",
    caption: "Enseignement — ICMS & Religion",
    tags: ["ICMS", "Religion", "Pédagogie", "Accompagnement"],
    gradient:
      "from-[#2b1d0e] via-[#1d150c] to-[#151515]",
  },
  {
    id: "musique",
    title: "Musique",
    category: "Culture & Musique",
    description:
      "Musicien, formateur et artiste-compositeur : compositions originales, formation musicale et transmission de la passion des sons.",
    image: "/images/act-musique.png",
    caption: "Marc au chant et au clavier — en direct",
    tags: ["Composition", "Formation musicale", "Artiste"],
    gradient:
      "from-[#331208] via-[#23100b] to-[#151515]",
    isRealPhoto: true,
  },
  {
    id: "ceremonie",
    title: "Maître de cérémonie",
    category: "Événementiel",
    description:
      "Animation et organisation d'événements culturels et sociaux : une voix qui fédère, structure et met en valeur chaque moment.",
    image: "/images/act-ceremonie.png",
    caption: "Marc en tenue de maître de cérémonie",
    tags: ["Animation", "Événements", "Organisation", "Communication"],
    gradient:
      "from-[#2e2313] via-[#1f180d] to-[#151515]",
    isRealPhoto: true,
  },
  {
    id: "club",
    title: "Club des Champions",
    category: "Éducation",
    description:
      "Coordonnateur du Club des Champions : un engagement au quotidien pour l'accompagnement et l'épanouissement des jeunes talents.",
    image: "/images/marc-club-169.png",
    caption: "Marc aux échanges avec le public — jeunes talents",
    tags: ["Coordination", "Jeunesse", "Mentorat"],
    gradient:
      "from-[#2d1a1a] via-[#1e1512] to-[#151515]",
    isRealPhoto: true,
  },
  {
    id: "entrepreneuriat",
    title: "Entrepreneuriat",
    category: "Entrepreneuriat",
    description:
      "Développement d'initiatives et de projets innovants, notamment dans le domaine de la formation musicale en ligne.",
    image: "/images/marc-projets-169.png",
    caption: "Marc à l'animation d'une conférence — initiatives & projets",
    tags: ["Innovation", "Projets", "Formation en ligne"],
    gradient:
      "from-[#231a2b] via-[#191519] to-[#151515]",
    isRealPhoto: true,
  },
];

export type JourneyItem = {
  number: string;
  icon: string; // clé d'icône lucide
  title: string;
  role: string;
  description: string;
  tags: string[];
  period?: string; // à compléter ultérieurement — jamais inventé
  current?: boolean;
};

export const journey: JourneyItem[] = [
  {
    number: "01",
    icon: "graduation",
    title: "Enseignement",
    role: "Enseignant d'ICMS et de Religion",
    description:
      "Transmission des connaissances et accompagnement pédagogique des apprenants.",
    tags: ["ICMS", "Religion"],
    current: true,
  },
  {
    number: "02",
    icon: "music",
    title: "Musique et formation",
    role: "Musicien, formateur et artiste-compositeur",
    description:
      "Formation musicale, accompagnement des apprenants et création de compositions originales.",
    tags: ["Composition", "Formation"],
  },
  {
    number: "03",
    icon: "mic",
    title: "Animation et événements",
    role: "Maître de cérémonie",
    description:
      "Animation et organisation d'événements culturels et sociaux.",
    tags: ["Animation", "Organisation"],
  },
  {
    number: "04",
    icon: "users",
    title: "Engagement associatif",
    role: "Coordonnateur du Club des Champions",
    description:
      "Accompagnement et épanouissement des jeunes talents.",
    tags: ["Mentorat", "Jeunesse"],
  },
  {
    number: "05",
    icon: "lightbulb",
    title: "Entrepreneuriat",
    role: "Entrepreneur",
    description:
      "Développement d'initiatives et de projets innovants dans le domaine de la formation.",
    tags: ["Innovation", "Projets"],
  },
];

export const stats = [
  { value: "5", label: "Domaines d'activité" },
  { value: "2", label: "Disciplines enseignées" },
  { value: "1", label: "Club des Champions coordonné" },
  { value: "100%", label: "Engagement et passion" },
];

export type SkillGroup = {
  name: string;
  highlighted?: boolean;
  skills: string[];
};

export const skills: SkillGroup[] = [
  {
    name: "Pédagogie",
    highlighted: true,
    skills: [
      "Enseignement d'ICMS",
      "Enseignement de Religion",
      "Transmission du savoir",
      "Accompagnement des apprenants",
      "Formation",
    ],
  },
  {
    name: "Musique",
    skills: [
      "Pratique musicale",
      "Formation musicale",
      "Composition artistique",
      "Créativité musicale",
    ],
  },
  {
    name: "Événementiel",
    skills: [
      "Maîtrise de cérémonie",
      "Animation d'événements",
      "Organisation",
      "Communication",
    ],
  },
  {
    name: "Leadership & Entrepreneuriat",
    skills: [
      "Coordination d'équipe",
      "Encadrement de jeunes talents",
      "Gestion de projets",
      "Esprit entrepreneurial",
    ],
  },
];

export type Service = {
  icon: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    icon: "graduation",
    title: "Enseignement",
    description:
      "Cours d'ICMS et de Religion pour un accompagnement éducatif solide.",
  },
  {
    icon: "music",
    title: "Formation musicale",
    description:
      "Apprentissage de la pratique musicale et de la composition.",
  },
  {
    icon: "mic",
    title: "Animation d'événements",
    description:
      "Maîtrise de cérémonie pour vos événements culturels et sociaux.",
  },
  {
    icon: "sparkles",
    title: "Accompagnement de jeunes",
    description:
      "Coordination et mentorat au sein du Club des Champions.",
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  initials: string;
  isDemo: boolean;
};

// Témoignages recueillis auprès de l'entourage de Marc.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Marc est un homme engagé et fiable : dans l'enseignement comme dans la musique, il donne toujours le meilleur de lui-même pour servir et faire grandir les autres.",
    author: "Noé",
    role: "De son entourage",
    initials: "N",
    isDemo: false,
  },
  {
    quote:
      "Sa passion pour la transmission et son sens de l'animation se ressentent dans tout ce qu'il entreprend. C'est quelqu'un d'inspirant et de très chaleureux.",
    author: "Marie France",
    role: "De son entourage",
    initials: "MF",
    isDemo: false,
  },
];

export const aboutParagraphs = [
  "Marc NOUGBOAKIN est une figure aux multiples talents, engagée depuis de nombreuses années dans la formation, la culture et l'éducation au Bénin.",
  "Enseignant, il accompagne les apprenants dans leur parcours éducatif, notamment à travers l'enseignement de l'ICMS et de la Religion. Il considère l'éducation comme un pilier essentiel du développement individuel et collectif.",
  "Passionné de musique, il exerce également comme musicien, formateur et artiste-compositeur. Il met sa sensibilité artistique au service de compositions originales et de la transmission des connaissances musicales.",
  "Reconnu pour son sens de l'animation et de l'organisation, il intervient également comme maître de cérémonie lors d'événements culturels et sociaux.",
  "En qualité de coordonnateur du Club des Champions, il participe à l'accompagnement et à l'épanouissement des jeunes talents.",
  "Entrepreneur dans l'âme, il porte également plusieurs initiatives innovantes, notamment dans le domaine de la formation musicale en ligne.",
  "À travers ses différentes activités, Marc NOUGBOAKIN souhaite contribuer à la transmission du savoir, à la valorisation de la culture et à la construction d'un avenir meilleur pour les jeunes générations béninoises.",
];

export type CarouselImage = {
  src: string;
  category: string;
  title: string;
};

// Les photographies réelles de Marc sont présentées en premier (recadrées 4:3) ;
// les visuels génériques sont explicitement étiquetés « Illustration ».
export const carouselImages: CarouselImage[] = [
  {
    src: "/images/marc-portrait-43.png",
    category: "Portrait",
    title: "Marc NOUGBOAKIN",
  },
  {
    src: "/images/marc-ceremonie-43.png",
    category: "Maîtrise de cérémonie",
    title: "Marc, maître de cérémonie",
  },
  {
    src: "/images/marc-scene-43.png",
    category: "Sur scène",
    title: "Marc sur scène",
  },
  {
    src: "/images/marc-clavier-43.png",
    category: "Musique",
    title: "Au chant et au clavier",
  },
  {
    src: "/images/marc-guitares-43.png",
    category: "Musique",
    title: "Formation musicale",
  },
  {
    src: "/images/marc-animation-43.png",
    category: "Animation",
    title: "Sensibilisation & animation",
  },
  {
    src: "/images/marc-jeunes-43.png",
    category: "Animation",
    title: "Échanges avec le public",
  },
  {
    src: "/images/marc-conference-43.png",
    category: "Maîtrise de cérémonie",
    title: "Conférences & cérémonies",
  },
  {
    src: "/images/marc-evenement-43.png",
    category: "Sur scène",
    title: "Moments musicaux",
  },
  {
    src: "/images/act-enseignement.png",
    category: "Illustration",
    title: "L'enseignement",
  },
];

export const navLinks = [
  { label: "Activités", href: "#activites" },
  { label: "Services", href: "#services" },
  { label: "À propos", href: "#a-propos" },
  { label: "Parcours", href: "#parcours" },
  { label: "Compétences", href: "#competences" },
  { label: "Témoignages", href: "#temoignages" },
  { label: "Vidéos", href: "#videos" },
  { label: "Blog", href: "#blog" },
  { label: "Actualités", href: "#actualites" },
  { label: "Événements", href: "#evenements" },
];

export const bioInfo = [
  { icon: "map-pin", label: "Basé au", value: "Bénin" },
  {
    icon: "briefcase",
    label: "Disponibilité",
    value: "Ouvert aux projets éducatifs, culturels et événementiels",
  },
  {
    icon: "mail",
    label: "Contact",
    value: "Via le formulaire et les réseaux",
  },
];

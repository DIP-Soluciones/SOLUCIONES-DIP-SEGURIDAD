export interface MetaContent {
  title: string;
  description: string;
}

export interface BrandContent {
  name: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface NavContent {
  links: readonly NavLink[];
  ctaLabel: string;
  ctaHref: string;
  languageLabel: string;
}

export interface TitlePart {
  text: string;
  highlight?: boolean;
}

export interface HeroContent {
  eyebrow: string;
  lead: string;
  rotatingWords: readonly string[];
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface AlarmSpotlightContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  description: string;
  highlights: readonly string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  whatsappLabel: string;
  whatsappMessage: string;
}

export interface BrandItem {
  name: string;
  logo: string;
  alt: string;
}

export interface BrandsContent {
  eyebrow: string;
  items: readonly BrandItem[];
}

export interface ClientItem {
  id: string;
  name: string;
  sector?: string;
  logo: string;
  alt: string;
}

export interface ClientsContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  intro: string;
  items: readonly ClientItem[];
}

export interface ServiceCategory {
  id: string;
  label: string;
}

export interface ShowcaseFeature {
  icon?: string;
  title: string;
  description?: string;
  tag?: string;
}

export interface ShowcaseCard {
  layout: "showcase";
  id: string;
  category: string;
  kicker?: string;
  headline: string;
  headlineAccent?: string;
  subline?: string;
  image: {
    src: string;
    alt: string;
    position?: {
      desktop?: string;
      mobile?: string;
    };
  };
  imageSide?: "left" | "right";
  features: readonly ShowcaseFeature[];
  cta?: {
    label: string;
    href: string;
  };
}

export interface CollageCard {
  layout: "collage";
  id: string;
  category: string;
  kicker?: string;
  headline: string;
  subline: string;
  tiles: readonly {
    src: string;
    alt: string;
    position?: {
      desktop?: string;
      mobile?: string;
    };
  }[];
  cta?: {
    label: string;
    href: string;
  };
}

export type ProductCard = ShowcaseCard | CollageCard;

export interface SolutionsContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  intro: string;
  itemLabel: string;
  cardCtaLabel: string;
  cardCtaHref: string;
  cardCtaMessage: string;
  cards: readonly ProductCard[];
}

export interface FeaturedProduct {
  id: string;
  category: string;
  brand: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FeaturedProductsContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  intro: string;
  carouselLabel: string;
  prevLabel: string;
  nextLabel: string;
  ctaLabel: string;
  cardAriaLabel: string;
  whatsappMessage: string;
  items: readonly FeaturedProduct[];
}

export type ProjectCategoryId = "camaras" | "portones" | "audio" | "iluminacion";

export interface WorkProject {
  id: string;
  title?: string;
  category: ProjectCategoryId;
  location?: string;
  image: string;
  alt: string;
}

export interface ProjectsContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  intro: string;
  viewMoreLabel: string;
  modalTitle: string;
  modalSubtitle: string;
  allFilterLabel: string;
  closeLabel: string;
  categories: readonly { id: ProjectCategoryId; label: string }[];
  items: readonly WorkProject[];
}

export type SpecializedServiceIconId = "condos" | "solar";

export interface SpecializedServiceItem {
  id: string;
  icon: SpecializedServiceIconId;
  kicker: string;
  title: string;
  titleAccent?: string;
  description: string;
  highlights: readonly string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  whatsappMessage: string;
}

export interface SpecializedServicesContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  intro: string;
  items: readonly SpecializedServiceItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BannerContent {
  title: string;
  faqTitle: string;
  faqs: readonly FaqItem[];
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface ProcessContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  intro: string;
  steps: readonly ProcessStep[];
}

export interface StatItem {
  value: number;
  decimals: number;
  prefix: string;
  suffix: string;
  label: string;
}

export interface StatsContent {
  eyebrow: string;
  items: readonly StatItem[];
}

export interface Review {
  id: number;
  rating: 1 | 2 | 3 | 4 | 5;
  authorName: string;
  comment: string;
  date: string;
}

export interface SummaryLabel {
  one: string;
  other: string;
}

export interface TestimonialsContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  isDemo: boolean;
  demoNotice: string;
  summaryLabel: SummaryLabel;
  starsLabel: string;
  reviewAriaLabel: string;
  prevLabel: string;
  nextLabel: string;
  items: readonly Review[];
}

export interface FormOption {
  label: string;
  value: string;
}

export interface FormField {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  helperText?: string;
  required: boolean;
  options?: readonly FormOption[];
}

export interface ContactFormContent {
  fields: readonly FormField[];
  selectPlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactContent {
  eyebrow: string;
  titleParts: readonly TitlePart[];
  intro: string;
  channelsTitle: string;
  email: string;
  phone: string;
  whatsapp: {
    number: string;
  };
  form: ContactFormContent;
}

export interface SocialLink {
  id: "whatsapp" | "instagram" | "facebook" | "email" | "tiktok" | "youtube" | "linkedin";
  label: string;
  href: string;
}

export interface FooterContent {
  tagline: string;
  navTitle: string;
  contactTitle: string;
  socialsTitle: string;
  copyright: string;
}

export interface FeaturesFlags {
  stats: boolean;
  clients: boolean;
  testimonials: boolean;
  featuredProducts: boolean;
  specializedServices: boolean;
}

export interface FloatingCtaContent {
  label: string;
  href: string;
}

export interface SiteContent {
  meta: MetaContent;
  brand: BrandContent;
  nav: NavContent;
  features: FeaturesFlags;
  floatingCta: FloatingCtaContent;
  services: readonly ServiceCategory[];
  socials: readonly SocialLink[];
  sections: {
    hero: HeroContent;
    alarmSpotlight: AlarmSpotlightContent;
    brands: BrandsContent;
    solutions: SolutionsContent;
    featuredProducts: FeaturedProductsContent;
    projects: ProjectsContent;
    specializedServices: SpecializedServicesContent;
    banner: BannerContent;
    process: ProcessContent;
    stats: StatsContent;
    clients: ClientsContent;
    testimonials: TestimonialsContent;
    contact: ContactContent;
  };
  footer: FooterContent;
}

const SERVICES: readonly ServiceCategory[] = [
  { id: "cctv", label: "Cámaras de seguridad" },
  { id: "gates", label: "Portones eléctricos" },
  { id: "condos", label: "Mantención a condominios" },
  { id: "solar", label: "Paneles fotovoltaicos y energía solar" },
  { id: "locks", label: "Chapas de seguridad" },
  { id: "alarms", label: "Alarmas" },
  { id: "beacons", label: "Balizas" },
  { id: "other", label: "Otros" },
];

const BASE_EXPERIENCE_YEARS = 11;
const EXPERIENCE_BASE_YEAR = 2026;
const EXPERIENCE_ROLLOVER_MONTH = 9; // Octubre (0-indexed)

function getExperienceYears(now: Date = new Date()): number {
  const completedCycles = Math.max(
    0,
    now.getFullYear() -
      EXPERIENCE_BASE_YEAR -
      (now.getMonth() >= EXPERIENCE_ROLLOVER_MONTH ? 0 : 1)
  );
  return BASE_EXPERIENCE_YEARS + completedCycles;
}

export const siteContent: SiteContent = {
  meta: {
    title: "Soluciones DiP | Seguridad electrónica, automatización y energía solar",
    description:
      "Cámaras de seguridad, portones eléctricos, mantención a condominios, paneles fotovoltaicos, chapas y alarmas. Diagnóstico, instalación y soporte.",
  },
  brand: {
    name: "DiP",
  },
  nav: {
    links: [
      { label: "Soluciones", href: "#soluciones" },
      { label: "Cómo Trabajamos", href: "#trabajos" },
      { label: "Contacto", href: "#contacto" },
    ],
    ctaLabel: "Solicitar diagnóstico",
    ctaHref: "#diagnostico",
    languageLabel: "ES",
  },
  features: {
    stats: true,
    clients: true,
    testimonials: true,
    featuredProducts: true,
    specializedServices: true,
  },
  floatingCta: {
    label: "Solicitar diagnóstico",
    href: "#diagnostico",
  },

  services: SERVICES,

  socials: [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/56966660120",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/soluciones_dip?knvt=ajVqMW5qeGw5aGUz",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/share/1BKSnmHuTN/",
    },
    {
      id: "email",
      label: "Correo",
      href: "mailto:solucionesdipltda@gmail.com",
    },
  ],

  sections: {
    hero: {
      eyebrow: "Seguridad electrónica",
      lead: "DiP resguarda tu",
      rotatingWords: [
        "Seguridad",
        "Electrónica",
        "Privacidad",
        "Hogar",
        "Negocio",
        "Automatización",
        "Mantención",
        "Iluminación",
        "Energía solar",
        "Audio",
        "Portones",
      ],
      subtitle:
        "Cámaras, alarmas, portones y control de acceso instalados con criterio. Más control, menos preocupaciones.",
      ctaLabel: "Solicitar diagnóstico",
      ctaHref: "#diagnostico",
      secondaryLabel: "Ver cómo trabajamos",
      secondaryHref: "#como-trabajamos",
    },
    alarmSpotlight: {
      eyebrow: "Disuasión y monitoreo activo",
      titleParts: [
        { text: "Protección visible " },
        { text: "las 24 horas.", highlight: true },
      ],
      description:
        "Cada instalación DiP combina señalética disuasiva con sistemas de cámaras, portones, citofonía y alarmas para mantener tu hogar o empresa resguardados todo el día.",
      highlights: [
        "Monitoreo en tiempo real desde tu celular",
        "Sensores de movimiento con alerta inmediata",
        "Grabación continua 24/7 y respaldo técnico",
      ],
      image: "/images/alarma-activada-dip.jpg",
      imageAlt:
        "Señalética DiP Alarma Activada: cámaras, portones, citofonía, alarma, monitoreo, sensor y grabación 24/7",
      ctaLabel: "Solicitar diagnóstico",
      ctaHref: "#diagnostico",
      whatsappLabel: "Consultar por WhatsApp",
      whatsappMessage:
        "Hola, me interesa cotizar un sistema de alarma, cámaras y monitoreo 24/7 con Soluciones DiP.",
    },
    brands: {
      eyebrow: "Trabajamos con marcas líderes",
      items: [
        { name: "Marca 1", logo: "/images/brands/marca-1.webp", alt: "Logo Marca 1" },
        { name: "Marca 2", logo: "/images/brands/marca-2.webp", alt: "Logo Marca 2" },
        { name: "Marca 3", logo: "/images/brands/marca-3.webp", alt: "Logo Marca 3" },
        { name: "Marca 4", logo: "/images/brands/marca-4.webp", alt: "Logo Marca 4" },
        { name: "Marca 5", logo: "/images/brands/marca-5.webp", alt: "Logo Marca 5" },
        { name: "Marca 6", logo: "/images/brands/marca-6.webp", alt: "Logo Marca 6" },
        { name: "Marca 7", logo: "/images/brands/marca-7.webp", alt: "Logo Marca 7" },
        { name: "Marca 8", logo: "/images/brands/marca-8.2.webp", alt: "Logo Marca 8" },
        { name: "Marca 9", logo: "/images/brands/marca-9.webp", alt: "Logo Marca 9" },
        { name: "Marca 10", logo: "/images/brands/marca-10.webp", alt: "Logo Marca 10" },
        { name: "Marca 11", logo: "/images/brands/marca-11.webp", alt: "Logo Marca 11" },
      ],
    },
    solutions: {
      eyebrow: "Qué hacemos",
      titleParts: [
        { text: "Ver más. " },
        { text: "Preocuparte menos.", highlight: true },
      ],
      intro: "La seguridad no es un dispositivo. Es la suma de cada detalle funcionando en sincronía.",
      itemLabel: "Producto",
      cardCtaLabel: "Cotizar este producto",
      cardCtaHref: "#diagnostico",
      cardCtaMessage: "Hola, me interesa cotizar: {title}.",
      cards: [
        {
          layout: "showcase",
          id: "gates-rossi",
          category: "gates",
          kicker: "Motor Portón Corredera",
          headline: "Rossi DZ",
          headlineAccent: "Nano / Turbo",
          subline: "Automatización de alto rendimiento para portones residenciales e industriales.",
          image: {
            src: "/images/services/gates-rossi/product.webp",
            alt: "Motor Rossi para portón automático",
          },
          imageSide: "left",
          features: [
            {
              icon: "power",
              title: "Apertura Nitro en 3 seg",
              tag: "Exclusiva",
              description: "Desplazamiento rápido del portón corredera.",
            },
            {
              icon: "cpu",
              title: "Cierre suave Smart Close",
              description: "Desaceleración controlada al finalizar el recorrido.",
            },
            {
              icon: "battery",
              title: "Bivolt 127/220V",
              tag: "Único modelo",
              description: "Compatible con redes eléctricas de 127V y 220V.",
            },
          ],
          cta: {
            label: "Cotizar este motor",
            href: "",
          },
        },
        {
          layout: "showcase",
          id: "hdcvi",
          category: "cctv",
          kicker: "CCTV Full HD",
          headline: "Tecnología HDCVI",
          headlineAccent: "Dahua",
          subline: "Videovigilancia profesional con transmisión en alta definición sin pérdida.",
          image: {
            src: "/images/services/hdcvi/product.webp",
            alt: "Sistema de cámaras HDCVI Dahua",
          },
          imageSide: "right",
          features: [
            {
              icon: "eye",
              title: "Imágenes 1080p nítidas",
              tag: "Full HD",
              description: "Transmisión de video en alta definición sin pérdida.",
            },
            {
              icon: "wifi",
              title: "Largo alcance por coaxial",
              description: "Señal estable a distancia mediante cableado coaxial.",
            },
            {
              icon: "bell",
              title: "Audio sobre el mismo cable",
              description: "Transmisión de audio integrada sin tendidos adicionales.",
            },
            {
              icon: "shield",
              title: "Infrarrojo nocturno",
              description: "Vigilancia continua en condiciones de oscuridad.",
            },
          ],
          cta: {
            label: "Cotizar CCTV",
            href: "",
          },
        },
        {
          layout: "showcase",
          id: "gates-et",
          category: "gates",
          kicker: "Motores Industriales",
          headline: "E.T. Systems",
          headlineAccent: "Serie Heavy",
          subline: "Potencia extrema y durabilidad para accesos de alto tráfico.",
          image: {
            src: "/images/services/gates-et/product.webp",
            alt: "Motor industrial E.T. Systems",
          },
          imageSide: "left",
          features: [
            {
              icon: "power",
              title: "Arrastre hasta 1000 kg",
              tag: "Heavy",
              description: "Diseñado para portones pesados y accesos de alto tráfico.",
            },
            {
              icon: "battery",
              title: "Batería respaldo 24VDC",
              description: "Operación continua incluso ante cortes de suministro eléctrico.",
            },
            {
              icon: "shield",
              title: "Sistema anti-aplastamiento",
              description: "Detección de obstáculos para mayor seguridad en el cierre.",
            },
            {
              icon: "cpu",
              title: "Central inteligente",
              description: "Gestión electrónica de maniobras y control de acceso.",
            },
          ],
          cta: {
            label: "Cotizar E.T. Systems",
            href: "",
          },
        },
        {
          layout: "showcase",
          id: "wizcolor",
          category: "cctv",
          kicker: "CCTV Color Nocturno",
          headline: "Hikvision WizColor",
          headlineAccent: "24/7",
          subline: "A todo color día y noche gracias a su óptica avanzada y luz suplementaria.",
          image: {
            src: "/images/services/wizcolor/product.webp",
            alt: "Cámara Hikvision WizColor a color",
          },
          imageSide: "right",
          features: [
            {
              icon: "eye",
              title: "Óptica F1.0 gran apertura",
              tag: "24/7",
              description: "Mayor captación de luz junto a iluminación suplementaria.",
            },
            {
              icon: "wifi",
              title: "Color real sin luz",
              description: "Imágenes a color durante todo el día y la noche.",
            },
            {
              icon: "cpu",
              title: "Detección personas y autos",
              description: "Identificación inteligente para reducir falsas alertas.",
            },
            {
              icon: "shield",
              title: "Certificación IP67",
              description: "Protección frente a polvo y lluvia para exterior.",
            },
          ],
          cta: {
            label: "Cotizar WizColor",
            href: "",
          },
        },
        {
          layout: "collage",
          id: "multivision",
          category: "other",
          kicker: "Soluciones Integrales",
          headline: "Seguridad Centralizada",
          subline: "Monitoreo multi-cámara y sistemas unificados en tiempo real.",
          tiles: [
            { src: "/images/services/multivision/tile-1.webp", alt: "Tile 1" },
            { src: "/images/services/multivision/tile-2.webp", alt: "Tile 2" },
            { src: "/images/services/multivision/tile-3.webp", alt: "Tile 3" },
            { src: "/images/services/multivision/tile-4.webp", alt: "Tile 4" },
          ],
          cta: {
            label: "Cotizar Multivisión",
            href: "",
          },
        },
      ],
    },
    featuredProducts: {
      eyebrow: "Productos destacados",
      titleParts: [
        { text: "Equipos que " },
        { text: "recomendamos.", highlight: true },
      ],
      intro: "Una selección de equipos para proteger tu hogar o negocio.",
      carouselLabel: "Productos destacados",
      prevLabel: "Ver productos anteriores",
      nextLabel: "Ver productos siguientes",
      ctaLabel: "Cotizar",
      cardAriaLabel: "Cotizar {title} por WhatsApp (se abre en una pestaña nueva)",
      whatsappMessage: "Hola, me interesa cotizar: {title}.",
      items: [
        {
          id: "ptz",
          category: "cctv",
          brand: "Dahua",
          title: "Cámara PTZ",
          description: "Giro y zoom para cubrir más área con una sola cámara.",
          image: "/images/products/ptz.webp",
          imageAlt: "Cámara domo PTZ Dahua con soporte de pared",
        },
        {
          id: "kit-4-camaras",
          category: "cctv",
          brand: "Dahua",
          title: "Kit 4 cámaras Full-Color",
          description: "Cuatro cámaras con imagen a color y grabador, con visualización desde el celular.",
          image: "/images/products/kit-4-camaras.webp",
          imageAlt: "Kit de cuatro cámaras, grabador y celular mostrando las imágenes",
        },
        {
          id: "kit-1080p",
          category: "cctv",
          brand: "Dahua",
          title: "Kit cámaras Full HD 1080p",
          description: "Cámaras domo y bullet con fuente de poder, disco duro y accesorios de instalación.",
          image: "/images/products/kit-1080p.webp",
          imageAlt: "Kit de cámaras domo y bullet con grabador, fuente de poder, disco duro y accesorios",
        },
        {
          id: "control-et",
          category: "gates",
          brand: "E.T. Systems",
          title: "Control remoto original",
          description: "Control de 2 botones para tu portón.",
          image: "/images/products/control-et.webp",
          imageAlt: "Control remoto azul E.T. de dos botones",
        },
        {
          id: "kit-motor",
          category: "gates",
          brand: "Rossi",
          title: "Kit motor para portón corredero",
          description: "Motor, 2 controles remotos y cremallera para automatizar tu portón.",
          image: "/images/products/kit-motor.webp",
          imageAlt: "Motor Rossi con dos controles remotos y una cremallera",
        },
        {
          id: "control-peccinin",
          category: "gates",
          brand: "Peccinin",
          title: "Control remoto Peccinin",
          description: "Control remoto de acceso con botones azules para portones compatibles.",
          image: "/images/products/control-peccinin.webp",
          imageAlt: "Control remoto negro Peccinin con botones azules",
        },
        {
          id: "control-nice",
          category: "gates",
          brand: "Nice",
          title: "Control remoto Nice",
          description: "Control remoto de 2 botones con terminación negro mate y borde blanco.",
          image: "/images/products/control-nice.webp",
          imageAlt: "Control remoto Nice negro con borde blanco y dos botones",
        },
        {
          id: "parlantes-pyle-panel",
          category: "other",
          brand: "Pyle",
          title: "Parlantes Pyle con panel de control",
          description: "Par de parlantes blancos para refuerzo de audio y ambientación.",
          image: "/images/products/parlantes-pyle-panel.webp",
          imageAlt: "Par de parlantes blancos Pyle mostrando rejilla frontal y panel trasero",
        },
        {
          id: "parlantes-pyle-soporte",
          category: "other",
          brand: "Pyle",
          title: "Parlantes Pyle con soporte",
          description: "Par de parlantes blancos con soporte orientable para muro o techo.",
          image: "/images/products/parlantes-pyle-soporte.webp",
          imageAlt: "Par de parlantes blancos Pyle con soportes de montaje",
        },
        {
          id: "parlante-bose",
          category: "other",
          brand: "Bose",
          title: "Parlante portátil Bose",
          description: "Equipo de audio portátil negro con controles laterales.",
          image: "/images/products/parlante-bose.webp",
          imageAlt: "Parlante negro Bose en ángulo con controles laterales",
        },
        {
          id: "citofono-dahua-negro",
          category: "other",
          brand: "Dahua",
          title: "Videoportero Dahua frente negro",
          description: "Frente de calle negro y monitor interior para control de acceso visual.",
          image: "/images/products/citofono-dahua-negro.webp",
          imageAlt: "Frente de portero negro Dahua junto a monitor blanco",
        },
        {
          id: "citofono-dahua-metal",
          category: "other",
          brand: "Dahua",
          title: "Videoportero Dahua acabado metálico",
          description: "Monitor táctil y unidad exterior metálica para ver y hablar con visitas.",
          image: "/images/products/citofono-dahua-metal.webp",
          imageAlt: "Monitor blanco Dahua con frente de portero metálico plateado",
        },
        {
          id: "kit-alarma-dahua",
          category: "other",
          brand: "Dahua",
          title: "Kit alarma inalámbrica Dahua",
          description: "Panel central, sensores de apertura y movimiento, sirena y control remoto.",
          image: "/images/products/kit-alarma-dahua.webp",
          imageAlt: "Kit de alarma inalámbrica Dahua con hub, sensores, sirena y llavero",
        },
        {
          id: "chapa-inteligente-ezviz",
          category: "other",
          brand: "EZVIZ",
          title: "Chapa inteligente EZVIZ",
          description: "Cerradura electrónica con teclado numérico y manilla para acceso seguro.",
          image: "/images/products/chapa-inteligente-ezviz.webp",
          imageAlt: "Chapa inteligente EZVIZ gris oscuro con medidas de referencia",
        },
      ],
    },
    projects: {
      eyebrow: "Nuestro trabajo",
      titleParts: [
        { text: "Instalaciones " },
        { text: "en terreno.", highlight: true },
      ],
      intro: "Conoce parte de los proyectos de seguridad y automatización que hemos implementado en hogares y empresas.",
      viewMoreLabel: "Ver más trabajos",
      modalTitle: "Galería de proyectos",
      modalSubtitle: "Explora nuestras instalaciones realizadas por categoría.",
      allFilterLabel: "Todos",
      closeLabel: "Cerrar galería",
      categories: [
        { id: "camaras", label: "Cámaras" },
        { id: "portones", label: "Portones" },
        { id: "audio", label: "Audio" },
        { id: "iluminacion", label: "Iluminación" },
      ],
      items: [
        {
          id: "trabajo-01",
          title: "Automatización portón corredera residencial",
          category: "portones",
          image: "/images/projects/trabajo-01.webp",
          alt: "Instalación de motor para portón corredera en acceso residencial",
        },
        {
          id: "trabajo-02",
          title: "Sistema CCTV perimetral Full HD",
          category: "camaras",
          image: "/images/projects/trabajo-02.webp",
          alt: "Cámaras de seguridad instaladas en exterior de empresa",
        },
        {
          id: "trabajo-03",
          title: "Iluminacion Interior",
          category: "iluminacion",
          image: "/images/projects/trabajo-03.webp",
          alt: "Iluminacion Interior completa para departamento de ventas",
        },
        {
          id: "trabajo-04",
          title: "Central de alarma y sensores interiores",
          category: "camaras",
          image: "/images/projects/trabajo-04.webp",
          alt: "Panel de alarma instalado y configurado en oficina",
        },
        {
          id: "trabajo-05",
          title: "Control de accesoy de señalización vehicular",
          category: "audio",
          image: "/images/projects/trabajo-05.webp",
          alt: "Sistema de audio para control vehicular",
        },
        {
          id: "trabajo-06",
          title: "Motor industrial serie Heavy",
          category: "portones",
          image: "/images/projects/trabajo-06.webp",
          alt: "Motor industrial instalado en portón de alto tráfico",
        },
        {
          id: "trabajo-07",
          title: "Iluminacion led para Farmacia",
          category: "iluminacion",
          image: "/images/projects/trabajo-07.webp",
          alt: "Iluminación LED instalada en interior de farmacia",
        },
        {
          id: "trabajo-08",
          title: "Iluminacion para fachada de condominio",
          category: "iluminacion",
          image: "/images/projects/trabajo-08.webp",
          alt: "Iluminación instalada en fachada de condominio",
        },
        {
          id: "trabajo-09",
          category: "iluminacion",
          image: "/images/projects/trabajo-09.webp",
          alt: "Instalación de iluminación exterior en condominio",
        },
        {
          id: "trabajo-10",
          category: "portones",
          image: "/images/projects/trabajo-10.webp",
          alt: "Instalación de portón eléctrico",
        },
        {
          id: "trabajo-11",
          category: "camaras",
          image: "/images/projects/trabajo-11.webp",
          alt: "Instalación de monitoreo de cámaras de seguridad",
        },
        {
          id: "trabajo-12",
          category: "iluminacion",
          image: "/images/projects/trabajo-12.webp",
          alt: "Instalación de iluminación interior para cafetería",
        },
        {
          id: "trabajo-13",
          category: "camaras",
          image: "/images/projects/trabajo-13.webp",
          alt: "Instalación de camaras interiores",
        },
        {
          id: "trabajo-14",
          category: "portones",
          image: "/images/projects/trabajo-14.webp",
          alt: "Instalación cercado eléctrico",
        },
        {
          id: "trabajo-15",
          category: "portones",
          image: "/images/projects/trabajo-15.webp",
          alt: "Instalación de portón eléctrico e iluminacion  de fachada",
        },
        {
          id: "trabajo-16",
          category: "camaras",
          image: "/images/projects/trabajo-16.webp",
          alt: "Instalación de camaras de seguridad en exterior",
        },
        {
          id: "trabajo-17",
          category: "portones",
          image: "/images/projects/trabajo-17.webp",
          alt: "Instalación de portón eléctrico y control de acceso",
        },
        {
          id: "trabajo-18",
          category: "portones",
          image: "/images/projects/trabajo-18.webp",
          alt: "Instalación de portón eléctrico y control de acceso en condominio",
        },
        {
          id: "trabajo-19",
          category: "iluminacion",
          image: "/images/projects/trabajo-19.webp",
          alt: "Instalación de sistema de corriente para iluminacion",
        },
        {
          id: "trabajo-20",
          category: "camaras",
          image: "/images/projects/trabajo-20.webp",
          alt: "Instalación de cámaras de seguridad en interior de supermercado",
        },
        {
          id: "trabajo-21",
          category: "audio",
          image: "/images/projects/trabajo-21.webp",
          alt: "Instalación de sistema de audio",
        },
        {
          id: "trabajo-22",
          category: "audio",
          image: "/images/projects/trabajo-22.webp",
          alt: "Instalación de sistema de audio",
        },
      ],
    },
    specializedServices: {
      eyebrow: "Servicios especializados",
      titleParts: [
        { text: "Soporte continuo y " },
        { text: "energía limpia.", highlight: true },
      ],
      intro:
        "Soluciones integrales para comunidades residenciales y proyectos de autonomía energética.",
      items: [
        {
          id: "mantencion-condominios",
          icon: "condos",
          kicker: "Comunidades y Edificios",
          title: "Mantención a",
          titleAccent: "Condominios",
          description:
            "Planes preventivos y correctivos en automatización y electricidad para asegurar la continuidad operativa de accesos y áreas comunes.",
          highlights: [
            "Mantención preventiva y reparación de portones automáticos de alto tráfico",
            "Revisión y normalización de tableros, iluminación y circuitos eléctricos comunes",
            "Soporte en control de acceso, citofonía, chapas eléctricas y cámaras perimetrales",
            "Atención programada y respuesta rápida ante fallas críticas",
          ],
          image: "/images/services/condominios.webp",
          imageAlt: "Mantención de automatización y electricidad en condominios",
          ctaLabel: "Cotizar mantención",
          whatsappMessage:
            "Hola, me interesa cotizar un plan de mantención de automatización / electricidad para un condominio.",
        },
        {
          id: "energia-solar",
          icon: "solar",
          kicker: "Eficiencia y Respaldo",
          title: "Paneles Fotovoltaicos y",
          titleAccent: "Energía Solar",
          description:
            "Diseño e instalación de sistemas solares para reducir el consumo eléctrico y mantener tus equipos críticos operativos ante cortes de suministro.",
          highlights: [
            "Instalación de paneles fotovoltaicos On-Grid y sistemas híbridos con baterías",
            "Respaldo energético continuo para portones, cámaras y sistemas de seguridad",
            "Dimensionamiento técnico a medida para hogares, empresas y condominios",
            "Montaje certificado con protecciones eléctricas y monitoreo desde el celular",
          ],
          image: "/images/services/energia-solar.webp",
          imageAlt: "Instalación de paneles fotovoltaicos y energía solar",
          ctaLabel: "Cotizar proyecto solar",
          whatsappMessage:
            "Hola, me interesa cotizar un proyecto de paneles fotovoltaicos / energía solar.",
        },
      ],
    },
    banner: {
      title: "La tecnología más avanzada es la que te deja vivir tranquilo.",
      faqTitle: "Preguntas frecuentes",
      faqs: [
        {
          question: "¿Qué servicios ofrecen?",
          answer:
            "Cámaras de seguridad, portones eléctricos, mantención a condominios (automatización y electricidad), paneles fotovoltaicos, chapas de seguridad, alarmas y balizas.",
        },
        {
          question: "¿Realizan planes de mantención para condominios?",
          answer:
            "Sí, ofrecemos mantención preventiva y correctiva en automatización de portones, control de acceso e instalaciones eléctricas de áreas comunes.",
        },
        {
          question: "¿Cómo funciona el diagnóstico?",
          answer:
            "Analizamos los riesgos y requerimientos técnicos de tu espacio, diseñamos una solución a tu medida y recién después cotizamos.",
        },
        {
          question: "¿Dan soporte después de la instalación?",
          answer: "Sí, hay soporte y seguimiento después de la entrega.",
        },
      ],
    },
    process: {
      eyebrow: "Nuestro método",
      titleParts: [
        { text: "Precisión " },
        { text: "por diseño.", highlight: true },
      ],
      intro: "Cada espacio tiene su propio lenguaje. Lo escuchamos, lo entendemos y construimos una solución que encaje.",
      steps: [
        {
          title: "Diagnóstico",
          description: "Analizamos riesgos y puntos críticos de tu espacio.",
        },
        {
          title: "Diseño",
          description: "Planificamos una solución a tu medida.",
        },
        {
          title: "Instalación",
          description: "Implementamos con equipos y cableado ordenado.",
        },
        {
          title: "Acompañamiento",
          description: "Soporte y seguimiento después de la entrega.",
        },
      ],
    },
    stats: {
      eyebrow: "Nuestra trayectoria",
      items: [
        {
          value: getExperienceYears(),
          decimals: 0,
          prefix: "+",
          suffix: "",
          label: "Años de experiencia",
        },
        { value: 500, decimals: 0, prefix: "+", suffix: "", label: "Clientes atendidos en la Región" },
      ],
    },
    clients: {
      eyebrow: "Clientes",
      titleParts: [
        { text: "Empresas que " },
        { text: "confían en Soluciones DiP.", highlight: true },
      ],
      intro: "Instituciones, industrias y comercios que respaldan la calidad de nuestras implementaciones.",
      items: [
        {
          id: "cliente-01",
          name: "Don Mario Repuestos",
          sector: "Automotriz",
          logo: "/images/clients/cliente-01.webp",
          alt: "Logo Don Mario Repuestos",
        },
        {
          id: "cliente-02",
          name: "Comercial CyC Chilemat",
          sector: "Ferretería y Construcción",
          logo: "/images/clients/cliente-02.webp",
          alt: "Logo Comercial CyC Chilemat",
        },
        {
          id: "cliente-03",
          name: "Chanco",
          sector: "Comercio",
          logo: "/images/clients/cliente-03.webp",
          alt: "Logo Chanco",
        },
        {
          id: "cliente-04",
          name: "Comercial Espinoza Hnos.",
          sector: "Ferretería Técnica",
          logo: "/images/clients/cliente-04.webp",
          alt: "Logo Comercial Espinoza Hnos.",
        },
        {
          id: "cliente-05",
          name: "Mayorista DyL",
          sector: "Distribución",
          logo: "/images/clients/cliente-05.webp",
          alt: "Logo Mayorista DyL",
        },
        {
          id: "cliente-06",
          name: "SportPro TV",
          sector: "Medios",
          logo: "/images/clients/cliente-06.webp",
          alt: "Logo SportPro TV",
        },
        {
          id: "cliente-07",
          name: "Farmacia Chanco",
          sector: "Salud",
          logo: "/images/clients/cliente-07.webp",
          alt: "Logo Farmacia Chanco",
        },
        {
          id: "cliente-08",
          name: "Universidad de Talca",
          sector: "Educación",
          logo: "/images/clients/cliente-08.webp",
          alt: "Logo Universidad de Talca",
        },
        {
          id: "cliente-09",
          name: "Empresa Cliente 9",
          sector: "Industria",
          logo: "/images/clients/cliente-09.webp",
          alt: "Logo Empresa Cliente 9",
        },
        {
          id: "cliente-10",
          name: "Empresa Cliente 10",
          sector: "Servicios",
          logo: "/images/clients/cliente-10.webp",
          alt: "Logo Empresa Cliente 10",
        },
        {
          id: "cliente-11",
          name: "Empresa Cliente 11",
          sector: "Comercio",
          logo: "/images/clients/cliente-11.webp",
          alt: "Logo Empresa Cliente 11",
        },
      ],
    },
    testimonials: {
      eyebrow: "Reseñas",
      titleParts: [{ text: "Tranquilidad " }, { text: "comprobada.", highlight: true }],
      isDemo: false,
      demoNotice: "Reseñas de ejemplo, no corresponden a clientes reales.",
      summaryLabel: { one: "Basado en {count} reseña", other: "Basado en {count} reseñas" },
      starsLabel: "Valoración de {rating} sobre 5 estrellas",
      reviewAriaLabel: "Leer reseña de {name}",
      prevLabel: "Ver reseñas anteriores",
      nextLabel: "Ver siguientes reseñas",
      items: [
        { id: 1, rating: 5, authorName: "Camila R.", date: "2026-09-12", comment: "Instalaron las cámaras en un día y quedó todo ordenado. Hoy veo mi local desde el celular." },
        { id: 2, rating: 5, authorName: "Jorge M.", date: "2026-09-03", comment: "El portón eléctrico funciona perfecto, incluso cuando se corta la luz." },
        { id: 3, rating: 4, authorName: "Patricia S.", date: "2026-08-21", comment: "Me explicaron cada opción sin enredos y el presupuesto fue claro." },
        { id: 4, rating: 5, authorName: "Rodrigo A.", date: "2026-08-14", comment: "Cambiaron todas las chapas de la oficina. Se nota la calidad y el cuidado." },
        { id: 5, rating: 5, authorName: "Marcela T.", date: "2026-07-30", comment: "La alarma avisó al instante cuando alguien intentó entrar. Hoy estoy mucho más tranquila." },
        { id: 6, rating: 5, authorName: "Felipe C.", date: "2026-07-18", comment: "Siempre responden cuando los necesito. El soporte después de instalar es real." },
        { id: 7, rating: 4, authorName: "Andrea L.", date: "2026-07-02", comment: "Las balizas dejaron la entrada del estacionamiento mucho más segura." },
        { id: 8, rating: 5, authorName: "Hernán V.", date: "2026-06-20", comment: "Primero hicieron un diagnóstico y recién después cotizaron. Eso me dio confianza." },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      titleParts: [
        { text: "Hablemos de " },
        { text: "tu seguridad.", highlight: true },
      ],
      intro: "Cuéntanos qué necesitas y te respondemos con una propuesta.",
      channelsTitle: "Contáctanos",
      email: "solucionesdipltda@gmail.com",
      phone: "+56966660120",
      whatsapp: {
        number: "56966660120",
      },
      form: {
        selectPlaceholder: "Selecciona un servicio",
        fields: [
          {
            name: "name",
            label: "Nombre",
            type: "text",
            placeholder: "Tu nombre completo",
            required: true,
          },
          {
            name: "email",
            label: "Correo electrónico",
            type: "email",
            placeholder: "tu@correo.com",
            required: true,
          },
          {
            name: "phone",
            label: "Teléfono (opcional)",
            type: "tel",
            placeholder: "+56 9 1234 5678",
            required: false,
          },
          {
            name: "service",
            label: "Servicio de interés",
            type: "select",
            placeholder: "Selecciona un servicio",
            required: false,
            options: SERVICES.map((s) => ({ label: s.label, value: s.id })),
          },
          {
            name: "message",
            label: "Mensaje",
            type: "textarea",
            placeholder: "¿En qué podemos ayudarte?",
            helperText: "Mínimo 10 caracteres",
            required: true,
          },
        ],
        submitLabel: "Solicitar diagnóstico",
        successMessage: "¡Gracias! Te contactaremos pronto.",
        errorMessage: "No pudimos enviar tu mensaje. Inténtalo nuevamente.",
      },
    },
  },
  footer: {
    tagline: "Seguridad electrónica integral para hogares y empresas.",
    navTitle: "Navegación",
    contactTitle: "Contacto",
    socialsTitle: "Síguenos",
    copyright: "© Soluciones DiP. Todos los derechos reservados.",
  },
} as const;
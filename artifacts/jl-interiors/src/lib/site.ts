const optimizedPhotos = new Set([
  "b9040e_7a8e648a2aa2447abe91fd1c3a496668~mv2.png",
  "b9040e_c5803f2ad84a485d9232e8add82fa6db~mv2.png",
  "b9040e_567a1f59f4d8463c90a8c9e2779fe7c7~mv2.png",
  "b9040e_dd290ff17d7942ab80f0f2711df46bd5~mv2.png",
  "b9040e_e4da4606a805431c9c093eef82d4e116~mv2.png",
]);
export const img = (file: string) => `${import.meta.env.BASE_URL}images/${optimizedPhotos.has(file) ? file.replace(/\.png$/, ".webp") : file}`;

export const LOGO = img("b9040e_57e441797f324171a9b83977bbd83afd~mv2.png");
export const PHONE = "250-826-4810";
export const PHONE_HREF = "tel:+12508264810";
export const EMAIL = "simon@jlinteriors.ca";
export const QUOTE_MAIL = "mailto:simon@jlinteriors.ca?subject=Interested%20in%20quote%20from%20JL%20Interiors";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/renovations", label: "Renovations" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about-us", label: "About Us" },
  { href: "/careers", label: "Careers" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const TEAM = [
  { name: "Joel Lesperence", role: "Owner", phone: "250-317-0600", tel: "tel:+12503170600", email: "joel@jlinteriors.ca" },
  { name: "Simon Boisvert", role: "Co-Owner", phone: "250-826-4810", tel: "tel:+12508264810", email: "simon@jlinteriors.ca" },
];

export const STATS = [
  { value: 2012, label: "Year of Establishment", plain: true },
  { value: 282, label: "Projects Completed" },
  { value: 150, label: "Professional Employees" },
  { value: 35, label: "Business Partners" },
];

export const PARTNERS = [
  { src: img("b9040e_5ecec2005216428888a7f0a220ad3fbb~mv2.png"), alt: "Greyback partner logo" },
  { src: img("b9040e_705ec9c036fc49e4bef65c53f275b5ab~mv2.png"), alt: "VanMar partner logo" },
  { src: img("b9040e_689468ec8d784ddf82d3d3bead78b0e1~mv2.png"), alt: "Scuka partner logo" },
  { src: img("b9040e_cbf1bf1622ee4fc6a4e94c18a3f24678~mv2.png"), alt: "Rykon partner logo" },
];

export const HOME_PROJECTS = [
  { src: img("b9040e_2baff2c6566840938db12253e2b6b451~mv2.jpg"), alt: "Large-scale JL Interiors project" },
  { src: img("b9040e_7a8e648a2aa2447abe91fd1c3a496668~mv2.png"), alt: "Large-scale JL Interiors project" },
  { src: img("b9040e_567a1f59f4d8463c90a8c9e2779fe7c7~mv2.png"), alt: "Large-scale JL Interiors project" },
  { src: img("b9040e_089dd7ba34cd490d8c16faac723188ba~mv2.jpg"), alt: "Large-scale JL Interiors project" },
  { src: img("b9040e_d7b06da74b194798a846b7c31beed055~mv2.jpg"), alt: "Large-scale JL Interiors project" },
  { src: img("b9040e_c5803f2ad84a485d9232e8add82fa6db~mv2.png"), alt: "Large-scale JL Interiors project" },
];

export const PROJECT_GALLERY = [
  { src: img("b9040e_a8156ddb5bb2459e98ee5912bdb9a71a~mv2.jpg"), alt: "JL Interiors drywall project" },
  { src: img("b9040e_61800d9f9d714a549cd253d3da6cd422~mv2.jpg"), alt: "JL Interiors drywall project" },
  { src: img("b9040e_e2ef3e947ad5467f98d1a43d85196454~mv2.jpg"), alt: "JL Interiors drywall project" },
  { src: img("b9040e_44bb22ac53044155b0c217766979bee7~mv2.jpg"), alt: "JL Interiors drywall project" },
  { src: img("b9040e_b8552389ab8b4f989b41f00cfb82eb5c~mv2.jpg"), alt: "JL Interiors drywall project" },
  { src: img("b9040e_07c579a075a74c1fa6d9de3c519cad4b~mv2.jpg"), alt: "JL Interiors drywall project" },
];

export type ServiceKey =
  | "Commercial Construction"
  | "Residential Construction"
  | "Pre-Construction"
  | "Special Projects"
  | "Renovations"
  | "General Inquiry";

export const SERVICE_OPTIONS: ServiceKey[] = [
  "Commercial Construction",
  "Residential Construction",
  "Pre-Construction",
  "Special Projects",
  "Renovations",
  "General Inquiry",
];

export type Service = {
  slug: string;
  title: string;
  key: ServiceKey;
  short: string;
  lead?: string;
  paragraphs: string[];
  list?: string[];
  closing?: string;
  image: string;
  imageAlt: string;
};

export const SERVICES: Service[] = [
  {
    slug: "commercial-construction",
    title: "Commercial Construction",
    key: "Commercial Construction",
    short: "Retail, office, multi-family and large-scale commercial drywall across the Okanagan.",
    paragraphs: [
      "At JL Interiors, we have the experience, workforce, and expertise to execute commercial construction projects of any size across the Okanagan. Whether it’s a retail space, office building, multi-family development, or large-scale commercial project, our team is equipped to deliver high-quality drywall solutions on time and within budget. With a dedicated management team, a skilled crew of over 100 drywall professionals, and a full-time service and cleanup team, we ensure every phase of the project runs smoothly—from boarding and taping to finishing and final quality checks. Our commitment to efficiency, precision, and exceptional service makes us a trusted partner for builders and developers throughout the region.",
    ],
    image: img("bbc3b919b1883805a6bad64ad264a889.jpg"),
    imageAlt: "foreman inspecting commercial construction site",
  },
  {
    slug: "residential-construction",
    title: "Residential Construction",
    key: "Residential Construction",
    short: "Reliable, high-quality drywall for custom homes and residential developments.",
    paragraphs: [
      "With extensive experience in residential construction, JL Interiors delivers reliable, high-quality drywall solutions for homes of all sizes. Our commitment to innovation and efficiency allows us to stay at the forefront of the industry, providing builders and homeowners with cutting-edge techniques and materials.",
      "We take pride in offering competitive pricing, on-time performance, and exceptional attention to detail, ensuring every home is finished to the highest standard. Safety and quality control are at the core of our process, guaranteeing a smooth and professional experience from start to finish.",
      "Explore our website to see our completed projects and client testimonials. Contact us today to discuss how we can support your next custom home or residential development.",
    ],
    image: img("b9040e_dd290ff17d7942ab80f0f2711df46bd5~mv2.png"),
    imageAlt: "Residential Construction",
  },
  {
    slug: "pre-construction",
    title: "Pre-Construction",
    key: "Pre-Construction",
    short: "Planning with builders and developers, plus full supply and installation.",
    lead: "At JL Interiors, we understand that a successful project starts with strong pre-construction planning. Our team works closely with builders and developers to ensure that every detail is accounted for before construction begins. We provide comprehensive supply and installation services, including:",
    paragraphs: [],
    list: [
      "Drywall",
      "Drywall Finishing (Mud & Tape)",
      "Texture Applications",
      "T-Bar & Acoustical Ceilings",
      "Steel Stud Framing (Walls, Drops, Bulkheads, etc.)",
      "Insulation",
    ],
    image: img("b9040e_e4da4606a805431c9c093eef82d4e116~mv2.png"),
    imageAlt: "Pre-construction planning",
  },
  {
    slug: "special-projects",
    title: "Special Projects",
    key: "Special Projects",
    short: "Complex drywall, specialty builds and flood damage restoration.",
    lead: "At JL Interiors, we specialize in complex drywall projects and flood damage renovations, helping homeowners and businesses restore and enhance their spaces with precision and efficiency. As one of the leading drywall contractors in the Okanagan, we bring years of expertise, cutting-edge technology, and a skilled team to every project, ensuring seamless execution from start to finish.",
    paragraphs: [
      "Whether it’s a specialty build, custom renovation, or urgent flood restoration, we prioritize efficiency, quality, and attention to detail. Our team is committed to on-time performance, competitive pricing, and the highest standards of safety, all while delivering a first-class customer experience.",
    ],
    closing: "When it comes to special projects and flood damage repairs, trust JL Interiors to get the job done right.",
    image: img("b9040e_cda682670b4f433fb9b9be767af4ea4e~mv2.jpg"),
    imageAlt: "Renovation",
  },
];

export const RENO_SERVICES = [
  "Drywall and drywall finishing",
  "Texture",
  "T-bar and acoustical ceilings",
  "Steel stud framing (walls, drops, bulkheads, etc.)",
  "Insulation",
];

export const RENO_PROJECTS = [
  {
    title: "Barn conversion into a 2 bedroom suite",
    items: ["Pine millwork", "Hardwood Floors", "Insulation Upgrades", "Electrical upgrade", "HVAC upgrade to a multi-head ductless split", "Barn door features"],
    images: [{ src: img("b9040e_311f0b5653a54a0dbd185a5207368583~mv2.jpg"), alt: "Barn conversion into 2 bedroom suite" }],
  },
  {
    title: "Kitchen update in a carriage house",
    items: ["Heated tile floor throughout kitchen area", "new kitchen cabinets", "Quartz countertops and subway tile backsplash", "Upgraded lighting and exterior door", "Added pantry with french door"],
    images: [
      { src: img("b9040e_4274135e32bc42a5b59a10cfd8357f45~mv2.jpg"), alt: "kitchen update" },
      { src: img("b9040e_6bfb3b02063e4327b386772ea80455ea~mv2.jpg"), alt: "kitchen update" },
    ],
  },
  {
    title: "Barn conversion into a wine tasting room",
    items: ["Custom epoxy floor finish", "T&G wood walls and ceilings", "upgraded insulation"],
    images: [{ src: img("b9040e_70556ff2e3e148dcaf25f9bc552d0157~mv2.jpg"), alt: "custom floor finish" }],
  },
];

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
  scopeHeading: string;
  scopeIntro: string;
  scopeItems: { title: string; detail: string }[];
  processSteps: { title: string; detail: string }[];
  projectTypes: string[];
  faqs: { q: string; a: string }[];
  serviceAreaNote: string;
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
    scopeHeading: "Full-Scope Commercial Interior Systems",
    scopeIntro:
      "Commercial builds demand code compliance, fire and acoustic performance, and tight coordination with mechanical, electrical, and glazing trades. We supply and install complete interior wall and ceiling packages so general contractors work with one accountable trade partner.",
    scopeItems: [
      {
        title: "Steel Stud Framing & Bulkheads",
        detail:
          "Light-gauge steel stud framing for interior partitions, demising walls, ceiling drops, soffits, and architectural bulkheads built to architectural plan specifications.",
      },
      {
        title: "Fire-Rated & Acoustic Drywall Assemblies",
        detail:
          "Type X fire-rated gypsum board, shaftwall assemblies, sound-attenuation batts, and resilient channel systems engineered to meet BC Building Code fire and STC requirements.",
      },
      {
        title: "High-Production Boarding, Taping & Finishing",
        detail:
          "Coordinated boarding and finishing crews delivering Level 4 and Level 5 finishes across long corridors, open offices, and retail showrooms where critical lighting exposes every seam.",
      },
      {
        title: "T-Bar & Suspended Acoustical Ceilings",
        detail:
          "Precision grid layout and acoustical tile installation for offices, medical clinics, institutional spaces, and retail units—coordinated around sprinklers, HVAC diffusers, and lighting.",
      },
      {
        title: "Thermal & Sound Insulation",
        detail:
          "Batt and acoustic insulation installed directly ahead of boarding so wall cavities are closed cleanly without waiting on a separate insulation subcontractor.",
      },
      {
        title: "Dedicated Site Cleanup & Deficiency Control",
        detail:
          "Our full-time service and cleanup crew manages scrap removal, dust control, and touch-ups throughout the build so subsequent trades walk into a clean, paint-ready space.",
      },
    ],
    processSteps: [
      {
        title: "Plan Review & Schedule Alignment",
        detail:
          "We review architectural drawings, fire-rating schedules, and site logistics with your superintendent to lock in crew sizing, material deliveries, and milestone dates.",
      },
      {
        title: "Framing, Insulation & Boarding",
        detail:
          "Our crews erect steel stud partitions, install thermal and acoustic insulation, and hang drywall cleanly around electrical, plumbing, and HVAC rough-ins.",
      },
      {
        title: "Taping, Mudding & Ceiling Systems",
        detail:
          "Experienced finishers apply multi-coat joint compound and sanding to the specified finish level while ceiling crews install T-bar grids and acoustical tiles.",
      },
      {
        title: "Walkthrough, Cleanup & Handover",
        detail:
          "Before painters arrive, our supervisors inspect surfaces under site lighting and our cleanup crew removes debris so the space is ready for the next phase on schedule.",
      },
    ],
    projectTypes: [
      "Multi-family condominiums & apartment buildings",
      "Retail storefronts & shopping centres",
      "Office tenant improvements (TIs) & corporate spaces",
      "Medical, dental & professional clinics",
      "Hospitality, restaurants & winery facilities",
      "Institutional, school & civic buildings",
    ],
    faqs: [
      {
        q: "Can JL Interiors staff large multi-phase commercial and multi-family schedules?",
        a: "Yes. With over 100 skilled drywallers and dedicated site management, we regularly staff multi-storey residential developments and large commercial fit-outs while holding aggressive general contractor timelines.",
      },
      {
        q: "Do you handle both steel stud framing and T-bar ceilings alongside drywall?",
        a: "Yes. Bundling steel stud framing, insulation, drywall boarding, taping, finishing, and T-bar acoustical ceilings under one contract eliminates trade handoff delays and keeps accountability clear.",
      },
      {
        q: "How do you manage dust and cleanup on active commercial job sites?",
        a: "Unlike crews that leave cleanup for the general contractor, JL Interiors operates a full-time service and cleanup team that keeps work zones organized, safe, and ready for following trades.",
      },
    ],
    serviceAreaNote:
      "Supporting general contractors, developers, and commercial property owners across Kelowna, West Kelowna, Lake Country, Vernon, Peachland, Summerland, and Penticton.",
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
    scopeHeading: "Residential Drywall & Insulation Craftsmanship",
    scopeIntro:
      "In a home, homeowners see every wall and ceiling up close under natural Okanagan sunlight every day. Our residential crews combine production efficiency with fine finishing detail so paint, trim, and cabinetry go in without a hitch.",
    scopeItems: [
      {
        title: "Custom Home Drywall Boarding",
        detail:
          "Accurate measuring, tight cutouts around electrical boxes and pot lights, and proper board orientation on vaulted ceilings, stairwells, and open-concept living areas.",
      },
      {
        title: "Precision Taping, Mudding & Sanding",
        detail:
          "Multi-coat joint finishing, crisp inside and outside corner beads, and feathered seams that disappear once primer and paint are applied.",
      },
      {
        title: "Smooth Level 5 & Custom Wall/Ceiling Textures",
        detail:
          "Whether your home calls for an ultra-smooth Level 5 finish in high-light great rooms or a consistent knockdown or subtle spray texture, we match the architectural spec cleanly.",
      },
      {
        title: "Complete Residential Insulation",
        detail:
          "Wall, attic, rim joist, and soundproofing insulation installed cleanly right before boarding—keeping your build airtight, energy-efficient, and on schedule.",
      },
      {
        title: "Moisture-Resistant & Fire-Rated Areas",
        detail:
          "Moisture-resistant board for bathrooms, laundry rooms, and basements, plus code-compliant fire-rated garage separations and suite assemblies.",
      },
      {
        title: "Clean Homes Ready for Finishing Trades",
        detail:
          "We protect subfloors, keep dust contained, and sweep sites thoroughly so flooring installers, cabinetmakers, and painters can start immediately.",
      },
    ],
    processSteps: [
      {
        title: "Site Readiness & Material Delivery",
        detail:
          "We verify framing, backing, and mechanical rough-ins, then stock drywall and insulation safely inside the home to protect materials from Okanagan weather swings.",
      },
      {
        title: "Insulation & Drywall Installation",
        detail:
          "Our insulation team seals thermal cavities and sound walls, followed seamlessly by our boarders hanging walls, ceilings, and custom architectural details.",
      },
      {
        title: "Multi-Coat Finishing & Texturing",
        detail:
          "Tapers apply tape, corner bead, and multiple coats of compound with proper cure time between passes, then sand smooth or apply your chosen texture.",
      },
      {
        title: "Quality Inspection & Cleanup",
        detail:
          "We perform a detailed visual check across walls and ceilings, complete any touch-ups, and leave the home clean and ready for primer and paint.",
      },
    ],
    projectTypes: [
      "Custom single-family lakefront & hillside homes",
      "Spec homes & residential subdivisions",
      "Townhomes, duplexes & carriage houses",
      "Secondary suites & legal basement developments",
      "Whole-home renovations & structural additions",
      "Garages, workshops & bonus rooms",
    ],
    faqs: [
      {
        q: "Should I choose Level 4 or Level 5 drywall finish for my home?",
        a: "Level 4 is standard for most residential walls painted with flat or eggshell paint. Level 5 adds a full skim coat and is recommended for rooms with large Okanagan windows, grazing natural light, or darker/higher-sheen paint colours.",
      },
      {
        q: "Can JL Interiors install both the insulation and the drywall in my new build?",
        a: "Yes. Having one Kelowna contractor handle both insulation and drywall prevents scheduling gaps between trades and guarantees clear accountability for the finished wall assembly.",
      },
      {
        q: "How long does drywall boarding and finishing take for a typical single-family home?",
        a: "Most standard single-family homes take roughly one to two weeks from boarding through final sanding, depending on square footage, ceiling heights, finish level, and seasonal drying conditions.",
      },
    ],
    serviceAreaNote:
      "Trusted by custom home builders and homeowners throughout Kelowna, West Kelowna, Lake Country, Peachland, Vernon, Summerland, and Penticton.",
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
    scopeHeading: "Preventing Costly Surprises Before Framing Starts",
    scopeIntro:
      "Involving your drywall and insulation contractor early pays off throughout the entire build. Our estimating and project management team collaborates with architects, developers, and general contractors during pre-construction to eliminate scope gaps, optimize assemblies, and lock in realistic schedules.",
    scopeItems: [
      {
        title: "Detailed Blueprint Takeoffs & Clear Pricing",
        detail:
          "Accurate material and labour takeoffs from architectural and structural drawings so your budget reflects real assemblies, ceiling heights, and finish specifications.",
      },
      {
        title: "Value Engineering & Assembly Review",
        detail:
          "Practical recommendations on board thicknesses, fire-rated wall types, acoustic assemblies, and framing details that maintain code compliance while controlling cost.",
      },
      {
        title: "Trade Sequencing & Milestone Scheduling",
        detail:
          "Coordinating when insulation, steel stud framing, boarding, taping, and ceiling grids slot in behind mechanical, electrical, and inspection milestones.",
      },
      {
        title: "Material Procurement & Okanagan Climate Planning",
        detail:
          "Planning supplier lead times for specialty gypsum boards, acoustic tiles, and insulation, plus staging and conditioning guidelines for hot summers and cold Okanagan winters.",
      },
    ],
    processSteps: [
      {
        title: "Drawing & Specification Intake",
        detail:
          "Share your architectural plans, tender documents, or preliminary sketches. We review wall schedules, finish levels, ceiling plans, and fire/sound requirements.",
      },
      {
        title: "Scope Clarification & Value Options",
        detail:
          "We flag potential conflicts—such as bulkhead drops, shaftwall access, or Level 5 lighting zones—early when adjustments are inexpensive.",
      },
      {
        title: "Transparent Written Proposal",
        detail:
          "You receive a clear, itemized written quote detailing exactly what is included across insulation, framing, drywall, finishing, texture, and ceilings.",
      },
      {
        title: "Mobilization & Site Handoff",
        detail:
          "Once approved, our management team transitions the plan directly to our site supervisors and crews so execution matches the pre-construction budget and timeline.",
      },
    ],
    projectTypes: [
      "Multi-family residential tenders & phased developments",
      "Commercial tenant build-outs & retail plazas",
      "Custom luxury homes with complex architectural ceilings",
      "Design-build projects requiring early budget validation",
    ],
    faqs: [
      {
        q: "How early should we bring JL Interiors into a new build?",
        a: "As soon as preliminary architectural drawings or tender sets are available. Early input helps catch assembly and scheduling bottlenecks before framing and mechanical rough-ins lock them in.",
      },
      {
        q: "Can you quote a bundled package covering insulation, framing, drywall, and ceilings?",
        a: "Yes. Providing one unified pre-construction estimate across all six interior scopes gives you cleaner cost comparisons and fewer change orders once construction starts.",
      },
      {
        q: "Do you provide reference packages for commercial and multi-family tenders?",
        a: "Absolutely. Contact our Kelowna office and we will provide a full reference package covering our recent and ongoing Okanagan projects.",
      },
    ],
    serviceAreaNote:
      "Partnering with Okanagan builders, developers, and general contractors from early budgeting through final handover across Kelowna and the surrounding valley.",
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
    scopeHeading: "Restoration, Repairs & Complex Architectural Drywall",
    scopeIntro:
      "Not every project is a straightforward new build. Water damage, occupied commercial renovations, and custom architectural features require experienced problem-solvers who can match existing surfaces seamlessly and work cleanly inside finished properties.",
    scopeItems: [
      {
        title: "Flood & Water Damage Drywall Restoration",
        detail:
          "Prompt replacement of flood-cut drywall and wet insulation once remediation and drying are complete, restoring walls and ceilings cleanly to pre-loss condition.",
      },
      {
        title: "Seamless Patching & Texture Matching",
        detail:
          "Invisible repairs after plumbing leaks, electrical upgrades, or structural modifications—including careful blending of existing smooth or textured ceiling and wall finishes.",
      },
      {
        title: "Architectural Features, Curves & Custom Bulkheads",
        detail:
          "Specialty steel stud framing and drywall work for curved walls, coffered ceilings, recessed light coves, feature fireplaces, and custom retail displays.",
      },
      {
        title: "Occupied Space & Renovation Protection",
        detail:
          "Careful containment, floor and furniture protection, dust management, and thorough daily cleanup when working in lived-in homes or operating commercial spaces.",
      },
    ],
    processSteps: [
      {
        title: "On-Site Assessment & Scope Review",
        detail:
          "We inspect the damaged or specialty area, verify moisture clearance on flood repairs, and identify the exact board, insulation, and texture match required.",
      },
      {
        title: "Containment & Surface Preparation",
        detail:
          "Adjacent finishes, flooring, and hallways are protected before any cutting, framing, or sanding begins.",
      },
      {
        title: "Precision Installation & Seamless Blending",
        detail:
          "We replace insulation and drywall, build custom framing details, and feather finishing coats into surrounding surfaces so transitions disappear after paint.",
      },
      {
        title: "Final Cleanup & Inspection",
        detail:
          "Our team cleans the work area thoroughly and walks the space with you to confirm every repair and detail meets our quality standard.",
      },
    ],
    projectTypes: [
      "Flood, burst pipe & insurance drywall restorations",
      "Kitchen, basement & whole-home renovation tie-ins",
      "Custom architectural ceilings, soffits & curved walls",
      "Commercial space reconfigurations & after-hours repairs",
      "Acoustic upgrades & soundproofing retrofits",
    ],
    faqs: [
      {
        q: "Can you match my existing ceiling or wall texture after flood damage?",
        a: "Yes. Our finishers have extensive experience blending new patches and full wall replacements into existing smooth, knockdown, and spray-textured surfaces.",
      },
      {
        q: "When should JL Interiors come in during a flood restoration?",
        a: "Reach out as soon as water extraction and drying are underway. We can review the scope early and schedule insulation and drywall replacement immediately once moisture readings are cleared.",
      },
      {
        q: "Do you take on custom renovation drywall in occupied homes?",
        a: "Yes. We protect existing floors and adjacent rooms, control dust carefully, and rely on our cleanup crew to leave your home tidy.",
      },
    ],
    serviceAreaNote:
      "Fast, reliable specialty drywall and flood restoration service for homeowners, strata councils, and businesses across Kelowna and the Okanagan Valley.",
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

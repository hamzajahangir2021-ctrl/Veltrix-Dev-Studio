export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  gallery: string[];
  technologies: string[];
  features: string[];
  challenge: string;
  solution: string;
  isConcept: boolean;
}

export const projectCategories = [
  "All",
  "Real Estate",
  "Restaurant",
  "Café",
  "Beauty",
  "Fitness",
  "E-commerce",
  "Healthcare",
  "Professional",
  "Automotive",
  "Construction",
  "Technology",
  "Other"
];

export const projects: Project[] = [
  {
    id: "primenest",
    name: "PrimeNest",
    category: "Real Estate",
    description: "A premium property discovery platform designed for high-end luxury real estate agencies.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    features: ["Advanced Search", "Interactive Maps", "Virtual Tours UI", "Agent Profiles"],
    challenge: "Creating an elegant interface that handles high-resolution property imagery without compromising performance.",
    solution: "Implemented lazy loading, optimized image delivery, and smooth scroll animations to create a luxurious feel.",
    isConcept: true
  },
  {
    id: "urbanplate",
    name: "Urban Plate",
    category: "Restaurant",
    description: "An elegant, atmospheric website for a fine-dining establishment featuring online reservations.",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["React", "CSS Modules", "GSAP"],
    features: ["Reservation System UI", "Dynamic Menus", "Parallax Scrolling", "Location Mapping"],
    challenge: "Translating the physical ambiance of a high-end restaurant into a digital experience.",
    solution: "Utilized a dark, sophisticated color palette with fluid transitions and high-quality food photography.",
    isConcept: true
  },
  {
    id: "novacart",
    name: "NovaCart",
    category: "E-commerce",
    description: "A lightning-fast modern storefront for a premium tech accessories brand.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Zustand"],
    features: ["Product Filtering", "Dynamic Cart", "Quick View Modal", "Responsive Grid"],
    challenge: "Building a storefront that feels instantaneous during navigation and product browsing.",
    solution: "Used Next.js app router for seamless client-side transitions and optimistic UI updates for the cart.",
    isConcept: true
  },
  {
    id: "forgefitness",
    name: "Forge Fitness",
    category: "Fitness",
    description: "A high-energy, bold website for an urban gym and personal training studio.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["HTML5", "Sass", "Vanilla JS"],
    features: ["Class Schedule UI", "Trainer Bios", "Membership Pricing", "Video Backgrounds"],
    challenge: "Creating a strong, motivating visual identity that appeals to serious athletes.",
    solution: "Employed bold typography, stark black and white contrasts, and energetic micro-interactions.",
    isConcept: true
  },
  {
    id: "nexoralabs",
    name: "Nexora Labs",
    category: "Technology",
    description: "A sleek, futuristic landing page for an AI-focused SaaS startup.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["React", "Three.js", "Tailwind CSS"],
    features: ["Interactive 3D Hero", "Feature Showcases", "Interactive Pricing", "Terminal Simulator UI"],
    challenge: "Visualizing complex AI concepts in an accessible, engaging way.",
    solution: "Integrated a lightweight WebGL interactive element and clean, data-driven UI components.",
    isConcept: true
  },
  {
    id: "lexoralegal",
    name: "Lexora Legal",
    category: "Professional",
    description: "A highly professional, trustworthy digital presence for a corporate law firm.",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Radix UI"],
    features: ["Practice Areas Directory", "Attorney Profiles", "Secure Contact Form UI", "Client Portal Mockup"],
    challenge: "Balancing modern design trends with traditional legal professionalism and accessibility.",
    solution: "Used a refined serif typography pairing, ample whitespace, and extremely clear navigation structures.",
    isConcept: true
  },
  {
    id: "brewandbean",
    name: "Brew & Bean",
    category: "Café",
    description: "A cozy and modern digital presence for an artisanal coffee shop.",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["Next.js", "Tailwind CSS"],
    features: ["Online Ordering UI", "Menu Display", "Location Map"],
    challenge: "Creating a warm, inviting atmosphere digitally.",
    solution: "Used warm earthy tones and high-quality photography to convey the café's vibe.",
    isConcept: true
  },
  {
    id: "luxebeauty",
    name: "Luxe Beauty Studio",
    category: "Beauty",
    description: "An elegant booking platform for a premium beauty salon.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1516975080661-4602bb57aab1?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["React", "Framer Motion"],
    features: ["Service Menu", "Booking Integration", "Stylist Profiles"],
    challenge: "Showcasing visual transformations cleanly.",
    solution: "Implemented a smooth, minimalist design focusing on imagery and easy navigation.",
    isConcept: true
  },
  {
    id: "gentlemanscut",
    name: "The Gentleman's Cut",
    category: "Professional",
    description: "A classic, masculine website for an upscale barber shop.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1521590832167-7bfcfaa6362f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["Next.js", "Tailwind CSS"],
    features: ["Appointment Booking", "Gallery", "Service Pricing"],
    challenge: "Balancing a vintage aesthetic with modern web capabilities.",
    solution: "Used a dark theme with gold accents and strong typography.",
    isConcept: true
  },
  {
    id: "apexmotors",
    name: "Apex Motors",
    category: "Automotive",
    description: "A high-performance digital showroom for a premium car dealership.",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["Next.js", "Three.js", "Tailwind"],
    features: ["Inventory Search", "3D Car Viewer Mockup", "Finance Calculator"],
    challenge: "Creating an exciting browsing experience for luxury vehicles.",
    solution: "Integrated fast image loading and sleek, dark UI elements.",
    isConcept: true
  },
  {
    id: "medicareclinic",
    name: "Medicare Clinic",
    category: "Healthcare",
    description: "A trustworthy and accessible portal for a modern medical facility.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200"
    ],
    technologies: ["React", "CSS Modules"],
    features: ["Patient Portal UI", "Doctor Directory", "Emergency Info"],
    challenge: "Ensuring maximum accessibility and clear information architecture.",
    solution: "Used high contrast, large typography, and simple navigation.",
    isConcept: true
  }
];

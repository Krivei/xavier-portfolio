export type ProjectCategory = "Web" | "Mobile" | "Game" | "UI/UX";

export interface ProjectImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  type: "github" | "live" | "figma" | "paper" | "doc";
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  role: string;
  tech: string[];
  summary: string;
  description: string;
  images: ProjectImage[];
  links: ProjectLink[];
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "stealth-startup",
    index: "01",
    title: "Stealth startup",
    tagline: "Early-stage startup project currently under wraps until public launch.",
    category: "Web",
    year: "2026",
    role: "Frontend Developer",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase Auth",
      "Swagger",
      "Google Maps",
      "Taiga.io",
      "GitHub",
      "Google Antigravity",
    ],
    summary:
      "An early-stage startup project scheduled to go public next year.",
    description: `An early-stage startup project that I am currently working on as a Frontend Developer. I cannot share much detail about the product yet since it will only go public next year.

We are a team of 7 consisting of a Founder (also lead developer), a Business and Finance lead, 3 Developers (including myself), a Brand Marketing lead, and a Business and Finance team member.

On the frontend, I build with **Next.js**, **React**, and **TypeScript**, integrate **Supabase Auth** for authentication and **Google Maps** for location features, read endpoint definitions through **Swagger**, track tickets in **Taiga.io**, and use **Google Antigravity** during development.`,
    images: [
      {
        url: "/projects/stealth-startup.jpg",
        alt: "Stealth startup location picker preview",
        caption: "Google Maps location picker (details blurred for confidentiality)",
      },
    ],
    links: [],
    featured: true,
  },
  {
    slug: "ivopor",
    index: "02",
    title: "IVoPoR",
    tagline: "Interactive Visualization of Opinion Poll Results — cross-filtered survey explorer.",
    category: "Web",
    year: "2026",
    role: "Developer",
    tech: ["Vite", "React", "D3.js", "GitLab", "Google Antigravity"],
    summary:
      "University project exploring cross-filtering visualizations for cybersecurity awareness survey data.",
    description: `**IVoPoR** (Interactive Visualization of Opinion Poll Results) is a university project where we designed and built a visualization system for exploring survey data on cybersecurity awareness (2,252 respondents).

The system focuses on **cross-filtering**, allowing users to interact directly with any chart to filter and compare subsets of respondents across both a standard overview dashboard and a rotatable circular overview.

We worked under 2 supervisors (both Master's graduates and researchers at the university's research lab) in a student team of 3: one teammate handling both development and design, one focusing purely on design, and myself focusing mainly on development while joining early brainstorming.`,
    images: [
      {
        url: "/projects/ivopor-circular.jpg",
        alt: "IVoPoR circular overview visualization",
        caption: "Rotatable circular overview with linked attribute filtering (102 of 2,252 respondents)",
      },
      {
        url: "/projects/ivopor-overview.jpg",
        alt: "IVoPoR cross-filtered overview dashboard",
        caption: "Overview dashboard with diverging safety habits and channel gap charts",
      },
    ],
    links: [],
  },
  {
    slug: "gate-mkp",
    index: "03",
    title: "GATE x MKP GmbH",
    tagline: "Web-based data pipeline orchestration for civil engineering workflows.",
    category: "Web",
    year: "2025",
    role: "Frontend Developer",
    tech: ["Vue.js", "VueFlow", "UIKit", "Docker", "GitHub"],
    summary:
      "Built with an interdisciplinary team of 6 students at Bauhaus University Weimar in collaboration with Marx Krontal Partner GmbH.",
    description: `GATE (Gaining Agile Team Experience) is an extracurricular program by Bauhaus University Weimar where student teams solve real engineering challenges for regional companies.

Working with a team of 5 other students and civil engineering firm **Marx Krontal Partner GmbH (MKP GmbH)**, we built a prototypical web application for data streaming and processing. Engineers can visually assemble pipelines where each node contains custom Python logic, execute nodes sequentially, and inspect input and output data side by side.

Because this was delivered directly to an industry partner, we emphasized clean, maintainable frontend architecture and agile sprint collaboration using SCRUM. I contributed to the frontend using **Vue.js**, **VueFlow**, **UIKit**, and **Docker**.`,
    images: [
      {
        url: "/projects/gate1.jpeg",
        alt: "GATE x MKP GmbH pipeline workspace",
        caption: "Visual node-based pipeline orchestration interface",
      },
      {
        url: "/projects/gate2.jpeg",
        alt: "GATE x MKP GmbH node configuration view",
        caption: "Side-by-side node execution and data comparison",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/MarxKrontalPartner/gate-weimar-group-1",
        type: "github",
      },
    ],
    featured: true,
  },
  {
    slug: "grow-at-ppij",
    index: "04",
    title: "Grow at PPIJ",
    tagline: "Career development hub and job portal for Indonesian students in Germany.",
    category: "Web",
    year: "2025",
    role: "Volunteer Web Developer",
    tech: ["Next.js", "React", "TypeScript", "TailwindCSS", "Strapi CMS", "GitHub"],
    summary:
      "A community platform showcasing career events, workshops, and job listings built collaboratively with PPI Jerman.",
    description: `**Grow at PPI Jerman** is a volunteer website initiative by the Indonesian Students Association in Germany (PPI Jerman) designed to help students navigate their career paths.

The platform brings together past and upcoming career development events alongside a curated job portal. Our cross-functional team included 1 project leader, 6 developers, 1 UI/UX designer, 2 content managers, and 2 illustrators — all active students across Germany collaborating through regular sprint meetings.

Built with **Next.js**, **React**, **TypeScript**, **TailwindCSS**, and **Strapi CMS**, with GitHub for collaborative version control.`,
    images: [
      {
        url: "/projects/GATPPIJ.png",
        alt: "Grow at PPIJ homepage",
        caption: "Landing experience for career events and opportunities",
      },
      {
        url: "/projects/GATPPIJ3.png",
        alt: "Grow at PPIJ portal section",
        caption: "Curated career resources and job portal views",
      },
    ],
    links: [
      {
        label: "Live Website",
        url: "https://growat.ppijerman.org/",
        type: "live",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/ppijerman/growat.ppij",
        type: "github",
      },
    ],
  },
  {
    slug: "personal-record",
    index: "05",
    title: "Personal Record",
    tagline: "Android fitness companion with camera-based AI rep counting.",
    category: "Mobile",
    year: "2023",
    role: "Android Developer & Researcher",
    tech: ["Kotlin", "Firebase Firestore", "Google ML Kit", "MVVM", "GitHub"],
    summary:
      "Undergraduate thesis mobile application combining workout tracking, routine planning, and pose-landmark repetition counting.",
    description: `**Personal Record** is an Android mobile application developed as the product of my undergraduate thesis research. It supports users on their weight management and strength training journey through four core features: a weight tracker, an educational guide on weightlifting and muscle growth, a custom exercise planner, and a real-time repetition counter powered by the smartphone camera.

Engineered with the **MVVM architecture** following the waterfall software development lifecycle — from requirements analysis through user testing — the app achieved a **7/10 score** on the System Usability Scale (SUS).

Built using **Kotlin**, **Firebase Firestore**, and **Google ML Kit** pose landmark tracking.`,
    images: [
      {
        url: "/projects/PersonalRecord.jpg",
        alt: "Personal Record Android app overview",
        caption: "Core fitness tracking and workout planning screens",
      },
      {
        url: "/projects/PersonalRecord2.jpg",
        alt: "Personal Record camera repetition tracker",
        caption: "Camera-powered landmark tracking and rep counter",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Krivei/Skripsi.git",
        type: "github",
      },
      {
        label: "Read Thesis Journal",
        url: "https://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/13791",
        type: "paper",
      },
    ],
  },
  {
    slug: "euro-puzzle",
    index: "06",
    title: "Euro Puzzle",
    tagline: "Tangible AR-inspired geography game developed at Bauhaus Gamesfabrik.",
    category: "Game",
    year: "2025",
    role: "Game Developer",
    tech: ["Unity", "C#", "QR Scanning", "GitHub", "Miro"],
    summary:
      "Physical puzzle pieces paired with scannable QR codes that reveal interactive 3D models of European Union countries.",
    description: `**Euro Puzzle** is a student game project developed in the **Bauhaus Gamesfabrik**. It blends physical puzzle pieces with digital interaction: players scan QR codes embedded on the map to reveal interactive 3D models of European Union member countries.

Designed to encourage tangible, hands-on learning for stronger memory retention, the project was developed with an agile workflow using **Unity**, **C#**, GitHub for version control, and Miro for sprint planning.`,
    images: [
      {
        url: "/projects/EUFriends.jpeg",
        alt: "Euro Puzzle game prototype",
        caption: "Physical puzzle pieces paired with digital 3D models",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Krivei/Geography_quiz",
        type: "github",
      },
    ],
  },
  {
    slug: "desa-segaran",
    index: "07",
    title: "Desa Segaran",
    tagline: "Digitalization portal highlighting local businesses, tourism, and culture.",
    category: "Web",
    year: "2022",
    role: "Web Developer",
    tech: ["Laravel", "PHP", "Bootstrap", "Figma", "GitHub"],
    summary:
      "Community service web portal with a custom CMS built during Indonesia's PKM village development program.",
    description: `**Desa Segaran** was a volunteer web development project created in 2022 as part of Indonesia's **Pengabdian Kepada Masyarakat (PKM)** program, where student teams spent a month supporting a local village.

The site promoted local businesses (UMKM), tourism destinations, and centuries-old cultural traditions while giving administrators an easy-to-use content management system. A team of 7 students — 3 designers, 3 developers, and a project manager — collaborated daily from Figma design to deployment.

Built with **Laravel**, **PHP**, **Bootstrap**, and **Figma**. While hosting has since concluded due to ended funding, the complete source code remains public.`,
    images: [
      {
        url: "/projects/desasegaran.jpg",
        alt: "Desa Segaran main landing page",
        caption: "Village overview and cultural showcase",
      },
      {
        url: "/projects/desaumkm.png",
        alt: "Desa Segaran local UMKM directory",
        caption: "Directory promoting local village businesses",
      },
      {
        url: "/projects/desapotensi.png",
        alt: "Desa Segaran tourism potentials",
        caption: "Highlighted tourism spots and regional heritage",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/victorimannuel/segaran-cantik.git",
        type: "github",
      },
    ],
  },
  {
    slug: "bacayuk",
    index: "08",
    title: "BACAYuk",
    tagline: "Personalized book summary platform concept and interactive Figma prototype.",
    category: "UI/UX",
    year: "2022",
    role: "UI/UX & Product Designer",
    tech: ["Figma", "Product Design", "User Flow", "Prototyping"],
    summary:
      "A two-sided reading app concept helping busy readers enjoy curated book summaries with rewards and creator donations.",
    description: `**BACAYuk** (Indonesian for "Let's Read") is a product design and business concept created for an *Applications and Game Product Design* course. It tackles reading time barriers by offering concise, community-written book summaries.

The platform connects two user groups: **readers** and **providers**. New readers complete a quick onboarding survey that tailors recommendations to their interests. As they read, they earn points redeemable for ad-free reading or premium summaries, while optionally tipping providers or buying full books. Providers earn revenue directly from reader donations.

This project was delivered as an interactive **Figma prototype** alongside a complete business plan document.`,
    images: [
      {
        url: "/projects/bacalogo.jpg",
        alt: "BACAYuk brand identity and logo",
        caption: "Brand identity concept for BACAYuk",
      },
      {
        url: "/projects/bacaintro.jpg",
        alt: "BACAYuk onboarding screens",
        caption: "Onboarding flow introducing summarized reading",
      },
      {
        url: "/projects/bacasurvey.jpg",
        alt: "BACAYuk personalization survey",
        caption: "Quick preference survey powering recommendations",
      },
    ],
    links: [
      {
        label: "Figma Prototype",
        url: "https://www.figma.com/proto/aIbcqeZ5XUWZMZgvY1ZCM9/Prototype-BACAYuk---DPAG?node-id=10-22&scaling=scale-down&page-id=0%3A1&starting-point-node-id=1%3A2",
        type: "figma",
      },
      {
        label: "Business Plan (ID)",
        url: "https://docs.google.com/document/d/1cRkOqOoz47ZSlKSb6DGtdvNug6wcGZVpHBqxVBzkFjU/edit?usp=sharing",
        type: "doc",
      },
    ],
  },
  {
    slug: "side-smartphone-ide",
    index: "09",
    title: "SIDE : Smartphone IDE",
    tagline: "Mobile IDE prototype making coding accessible on smartphones.",
    category: "UI/UX",
    year: "2021",
    role: "UI/UX Designer",
    tech: ["Figma", "Mobile UX", "Prototyping", "Design Systems"],
    summary:
      "Competition concept enabling learners to write code, follow tutorials, and join developer discussions directly from their phones.",
    description: `**SIDE (Smartphone IDE)** was created in 2021 for an Indonesian university competition with a simple mission: make learning to program accessible even without a laptop.

The prototype combines a mobile-friendly code editor, structured programming tutorials, and community discussion forums so students can ask questions and share solutions anywhere. It was also one of my foundational projects in mastering **Figma** and interactive mobile prototyping.`,
    images: [
      {
        url: "/projects/Logo.png",
        alt: "SIDE Smartphone IDE logo",
        caption: "Visual identity for SIDE: Smartphone IDE",
      },
      {
        url: "/projects/Homepage.png",
        alt: "SIDE mobile IDE homepage",
        caption: "Home dashboard with quick access to coding and tutorials",
      },
      {
        url: "/projects/forumdiskusi.png",
        alt: "SIDE discussion forum screen",
        caption: "Community Q&A forum for collaborative learning",
      },
    ],
    links: [
      {
        label: "Figma Prototype",
        url: "https://www.figma.com/proto/AE1zqgLQm1MX0Qam5e4ReT/Untitled?node-id=1-141&p=f&t=IuEji234kmp3ueat-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A141",
        type: "figma",
      },
    ],
  },
];

export function getProjectByParam(param: string): ProjectItem | undefined {
  const decoded = decodeURIComponent(param);
  return PROJECTS.find(
    (project) =>
      project.slug === decoded ||
      project.title.toLowerCase() === decoded.toLowerCase()
  );
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectItem | null;
  next: ProjectItem | null;
} {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? PROJECTS[idx - 1] : null,
    next: idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null,
  };
}

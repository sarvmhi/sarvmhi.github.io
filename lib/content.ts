// All site copy lives here, so text can be edited without touching layout code.
// Text is copied from the Figma file; items marked DRAFT still need your input.

export const profile = {
  name: "Sarvin M.",
  role: "Product Designer",
  focusArea: "Human-Computer Interaction",
  badge: {
    id: "ID / SRV-01-26",
    specializations: "Media Design",
    focus: "B2C",
    status: "Open to Work",
    workMode: "Hybrid",
    photo: "/assets/badge/sarvin.webp" as string | null,
  },
  stats: [
    { value: "4", label: "Years of Experience" },
    { value: "20", label: "Completed Projects" },
  ],
  cvFile: "/Sarvin-CV.pdf",
};

export const education = [
  {
    degree: "BSc. Computer Engineering",
    years: "2019-2025",
    school: "Shahid Beheshti University",
  },
];

// The stamp collage on the About page has one slot per issuer (see components/Certificates.tsx)
export const certificates = {
  amanj: { title: "Product Design", issuer: "Amanj Academy" },
  ibm: { title: "UI/UX Designer", issuer: "IBM" },
  adobe: { title: "Graphic Designer", issuer: "Adobe" },
  google: { title: "UX Design", issuer: "Google" },
};

export const languages = [
  { name: "English", level: "IELTS 7.0" },
  { name: "French", level: "A1" },
];

export type Tool = { name: string; logo: string | null; size?: number };

export const howIWork: {
  number: string;
  title: string;
  align: "left" | "right";
  skills: string[];
  tools: Tool[];
}[] = [
  {
    number: "01",
    title: "Discover",
    align: "left",
    skills: ["User Research (Interviews, Surveys)", "Competitive Analysis", "Personas and Journey Mapping"],
    tools: [
      { name: "Notion", logo: "/assets/tools/notion.svg" },
      { name: "Google Forms", logo: "/assets/tools/google-forms.webp" },
      { name: "NotebookLM", logo: "/assets/tools/notebooklm.svg" },
    ],
  },
  {
    number: "02",
    title: "Design",
    align: "right",
    skills: ["Information Architecture", "Wireframing and Prototyping", "Design Systems"],
    tools: [
      { name: "Figma", logo: "/assets/tools/figma.svg" },
      { name: "Illustrator", logo: "/assets/tools/illustrator.svg" },
      { name: "Photoshop", logo: "/assets/tools/photoshop.svg" },
    ],
  },
  {
    number: "03",
    title: "Validate",
    align: "left",
    skills: ["Usability Testing", "A/B Testing", "Heuristic Evaluation"],
    tools: [
      { name: "MS Clarity", logo: "/assets/tools/ms-clarity.webp" },
      { name: "Maze", logo: "/assets/tools/maze.webp" },
    ],
  },
  {
    number: "04",
    title: "Build",
    align: "right",
    skills: ["Design Handoff", "Design QA", "Documentation"],
    tools: [
      { name: "React", logo: "/assets/tools/react.svg" },
      { name: "HTML", logo: "/assets/tools/html.svg" },
      { name: "CSS", logo: "/assets/tools/css.svg", size: 26 },
    ],
  },
];

export type Job = {
  role: string;
  company: string;
  location: string;
  dates: string;
  logo: { src: string | null; width: number; height: number };
  tasks: string[];
  tasksTitle?: string; // heading above the tasks; "Completed Tasks" if left out
};

export const jobs: Record<"namava" | "shabakeh" | "freelance" | "filmnet", Job> = {
  namava: {
    role: "Product Designer",
    company: "Namava",
    location: "Hybrid",
    dates: "Nov 2026 - Present",
    logo: { src: "/assets/logos/namava.webp", width: 50, height: 16 },
    // the job is ongoing, so the list isn't titled "Completed Tasks"
    tasksTitle: "Current Tasks",
    tasks: [
      "Build token-based design systems for Namava’s web, mobile, and TV apps, standardizing color, corner radius, and other UI variables across platforms.",
      "Design the iOS app’s updated UI in line with Apple’s Human Interface Guidelines.",
    ],
  },
  shabakeh: {
    role: "UI/UX Designer",
    company: "Shabakeh Afzar",
    location: "Tehran, Iran",
    dates: "Oct 2021 - Oct 2024",
    logo: { src: "/assets/logos/shabakeh-afzar.webp", width: 75, height: 37 },
    tasks: [
      "Designed a Jira-replacing project management platform with role-based dashboards for 20 technical staff.",
      "Designed an IT support ticketing system that cut call-center volume by 26%.",
      "Redesigned the corporate website’s information architecture for clearer services and stronger lead generation.",
    ],
  },
  // NOTE: in Figma the task lists of Freelancer and Filmnet are swapped
  // (TV/streaming work sits next to Freelancer). They are matched to the right company here.
  freelance: {
    role: "Product Designer",
    company: "Freelancer",
    location: "Hybrid",
    dates: "May 2026 - Present",
    logo: { src: "/assets/logos/freelance.webp", width: 30, height: 30 },
    tasks: [
      "Designed an eyewear e-commerce site with AR virtual try-on, shifting ~30% of sales from social media to the website.",
      "Designed a pediatric booking platform for mothers of children under 5, with vaccine reminders and urgent visits.",
    ],
  },
  filmnet: {
    role: "Product Designer",
    company: "Filmnet",
    location: "Tehran, Iran",
    dates: "Aug 2025 - Jan 2026",
    logo: { src: "/assets/logos/filmnet.webp", width: 75, height: 17 },
    tasks: [
      "Established a token-based design system across TV and web apps.",
      "Redesigned TV web browsing flow: ~27% decrease in dead clicks and early exits, +14% load speed.",
      "Drove +40% CTR on exclusive content via a VWO A/B test on trailer-preview banners.",
      "Shipped wireframes and hi-fi Figma prototypes to production.",
    ],
  },
};

export type Project = {
  title: string;
  field: string;
  tags: string[];
  description: string;
  // Put cover images in public/assets/projects/ and set the path here
  image: string | null;
  caseStudyUrl: string | null;
  // A case study built into the site: "View Case Study" opens it over the page
  caseStudy?: "filmnet-tv" | "filmnet-ds" | "filmnet-ios" | "brain-bucks" | "filio" | "checkapp";
};

export const projects: Project[] = [
  {
    title: "Filmnet TV v2.0",
    field: "Media",
    tags: ["B2C", "Smart TV"],
    description:
      "A remote-first redesign of Filmnet's TV app that cut dead clicks and early exits by ~27%.",
    image: "/assets/projects/filmnet-tv/cover-screens.webp",
    caseStudyUrl: null,
    caseStudy: "filmnet-tv",
  },
  {
    title: "Filmnet Design System",
    field: "Media",
    tags: ["Design System", "Web"],
    description:
      "Filmnet's first design system, built from zero for web and later extended to mobile, TV, iOS and Android.",
    image: "/assets/projects/filmnet-ds/cover-v2.webp",
    caseStudyUrl: null,
    caseStudy: "filmnet-ds",
  },
  {
    title: "Filmnet iOS",
    field: "Media",
    tags: ["B2C", "iOS"],
    description:
      "A native iPhone redesign on Apple's guidelines and Liquid Glass that lifted the App Store rating from 3.7 to 4.2.",
    image: "/assets/projects/filmnet-ios/cover-iphone-18.webp",
    caseStudyUrl: null,
    caseStudy: "filmnet-ios",
  },
];

// Second carousel, under the first: more projects.
export const moreProjects: Project[] = [
  {
    title: "Brain Bucks",
    field: "Gaming",
    tags: ["B2C", "Mobile"],
    description: "A Telegram mini app quiz where people duel in real time and compete in seasonal challenges.",
    image: "/assets/projects/brain-bucks/cover-five.webp",
    caseStudyUrl: null,
    caseStudy: "brain-bucks",
  },
  {
    title: "Filio",
    field: "Construction",
    tags: ["B2B", "Web", "Mobile"],
    description: "A construction platform that keeps site photos and reports in one place: +36% project visibility, −41% time finding media.",
    image: "/assets/projects/filio/cover-tablet.webp",
    caseStudyUrl: null,
    caseStudy: "filio",
  },
  {
    title: "CheckApp",
    field: "Health",
    tags: ["B2C", "iOS"],
    description: "An AI wellness companion that turns a daily health check into a short, friendly video chat.",
    image: "/assets/projects/checkapp/cover-companions.webp",
    caseStudyUrl: null,
    caseStudy: "checkapp",
  },
];

// Research section: the publication card on the left, two paragraphs on the right.
// Fields in [BRACKETS] still need your text.
export const research = {
  publicationUrl: "https://www.sciencedirect.com/science/article/pii/S1875952125001521",
  journal: "Entertainment Computing",
  year: "2026",
  publisher: "Elsevier",
  keywords: ["Serious games", "Learning Psychology"],
  title: "Developing a Serious Game for Enhancing Student Problem-Solving: A Three-Layers Effectiveness Model",
  summary:
    "A narrative Unity game, built on transformative learning theory, that coaches students through everyday problems. Tested with 20 undergraduates, it scored 74.75 on the System Usability Scale (Excellent).",
};

// Footer links: LinkedIn, email and GitHub. An icon without a link shows but doesn't go anywhere yet.
export const contact = {
  linkedin: "https://www.linkedin.com/in/sarvmhi" as string | null,
  email: "sarvmhi@gmail.com" as string | null,
  github: "https://github.com/sarvmhi" as string | null,
};

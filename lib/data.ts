export const profile = {
  name: "Nafriel Ramadhan",
  role: "Creative Engineer",
  location: "Jakarta, ID",
  tagline:
    "Building fast, clean, and delightful web applications — from idea to production.",
  headline:
    "who loves turning ideas into product people can actually use.",
  bio: "With a background in technology and a passion for product & design, he brings engineering and creativity together to build meaningful things.",
  available: true,
  email: "muhammad.nafriel@gmail.com",
  currentWork:
    "Learner @Apple Developer Academy Indonesia",
  nowPlaying: {
    title: "Burning Hour",
    artist: "Jadu Heart",
    spotifyUrl: "https://open.spotify.com/search/Jadu%20Heart%20Burning%20Hour",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/nafrielramadhan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-nafriel-ramadhan-400117208/" },
    { label: "Instagram", href: "https://www.instagram.com/nafradhan/" },
  ],
};

export type DrawingItem = {
  id: string;
  title: string;
  src: string;
  medium?: string;
};

export const drawingsList: DrawingItem[] = [
  { id: "1", title: "Bali Girl", src: "/drawing/bali_girl.PNG", medium: "Procreate" },
  { id: "2", title: "Fairy", src: "/drawing/fairy.PNG", medium: "Procreate" },
  { id: "3", title: "Group Fairy", src: "/drawing/group_fairy.PNG", medium: "Procreate" },
  { id: "4", title: "Rabbit", src: "/drawing/rabbit.PNG", medium: "Procreate" },
];

export type SpotifyTrack = {
  title: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  audioUrl: string;
  spotifyUrl: string;
  coverImage?: string;
  gradient: string;
};

export const spotifyPlaylist: SpotifyTrack[] = [
  {
    title: "Burning Hour",
    artist: "Jadu Heart",
    album: "Hyper Romance",
    duration: 279, // 4 mins 39 secs
    audioUrl: "/audio/burning_hour.mp3",
    coverImage: "/audio/hyper romance_jadu heart.jpg",
    spotifyUrl: "https://open.spotify.com/search/Jadu%20Heart%20Burning%20Hour",
    gradient: "from-purple-900 via-indigo-900 to-slate-950",
  },
  {
    title: "The Only Exception",
    artist: "Paramore",
    album: "Brand New Eyes",
    duration: 267, // 4 mins 27 secs
    audioUrl: "/audio/the_only_exception.mp3",
    coverImage: "/audio/the_only_exception.jpg",
    spotifyUrl: "https://open.spotify.com/search/Paramore%20The%20Only%20Exception",
    gradient: "from-amber-600 to-yellow-950",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Alex Johnson",
    role: "Engineering Manager at TechCorp",
    quote:
      "Write a short testimonial from a colleague, manager, or client you've worked with.",
  },
  {
    name: "Sarah Lee",
    role: "Product Manager at StudioLab",
    quote:
      "Write a second testimonial here — highlighting your collaboration, communication, or code quality.",
  },
  {
    name: "David Chen",
    role: "Staff Software Engineer",
    quote:
      "Write a third testimonial here. You can customize or remove this if you don't have testimonials yet.",
  },
];

export const stack = [
  {
    category: "Skills",
    items: [
      "Product Management",
      "UI/UX Design",
      "Data Analysis",
      "AI Engineer",
      "Front-end Developing",
    ],
  },
  {
    category: "Programming Languages",
    items: [
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Java",
      "Python",
      "SQL",
      "C#",
    ],
  },
  {
    category: "Frameworks",
    items: ["Next.js", "React", "Tailwind CSS", "Spring Boot"],
  },
  {
    category: "Tools",
    items: [
      "Jira",
      "Asana",
      "Figma",
      "Adobe Creative Suite",
      "Tableau",
      "Excel",
      "Power BI",
    ],
  },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
  skills?: string[];
};

export const experiences: Experience[] = [
  {
    role: "iOS Developer / Learner",
    company: "Apple Developer Academy Indonesia",
    period: "Feb 2026 — Present",
    points: [
      "Developed iOS applications using Swift and SwiftUI, applying Apple Human Interface Guidelines (HIG) for intuitive UI/UX.",
      "Collaborated in cross-functional teams to design, prototype, and iterate app features through agile sprints.",
      "Integrated APIs and explored AI-driven features to enhance application functionality.",
      "Conducted user testing and incorporated feedback to improve usability and performance.",
    ],
    skills: ["Swift", "SwiftUI", "Apple HIG", "Agile", "API Integration"],
  },
  {
    role: "Research Assistant",
    company: "ML & Computer Vision Lab - Faculty of Computer Science Universitas Indonesia",
    period: "Oct 2025 — May 2026",
    points: [
      "Built a large-scale dataset for machine translation from Bahasa Indonesia text into SIBI and BISINDO sign language glosses using TVRI news broadcasts, leveraging OCR, ASR, computer vision, and video processing pipelines for automated data extraction and alignment.",
      "Developed machine translation models for converting Bahasa Indonesia text into SIBI and BISINDO sign language glosses through dataset curation, preprocessing, and fine-tuning multilingual transformer models such as NLLB-200 and mBART50.",
      "Researched how open-source LLMs, such as Gemma 2 9B, Llama 3.1 8B, and Qwen 2.5 7B, can be applied to machine translation from Bahasa Indonesia into SIBI and BISINDO sign language glosses using in-context learning and few-shot prompting.",
      "Published an Indonesian Sign Language dataset consisting of Bahasa Indonesia and SIBI sentence pairs through intellectual property registration (HKI), along with an optimized dataset splitting strategy to support the development of translation models and improve accessibility for the Deaf community.",
    ],
    skills: ["Machine Translation", "Transformers", "Computer Vision", "LLMs", "NLP", "HKI"],
  },
  {
    role: "Data & AI Technology Consultant",
    company: "RSM Indonesia",
    period: "Oct 2025 — Feb 2026",
    points: [
      "Developed and maintained backend services using Django, designing secure REST APIs and optimizing data flow between client systems and internal analytics platforms.",
      "Built and integrated React-based front-end dashboards for data visualization, enhancing user experience and interactivity.",
      "Implemented machine learning models for client-specific predictive analytics.",
      "Created Tableau dashboards to visualize KPIs, investment trends, and executive summaries for client presentations.",
    ],
    skills: ["Django", "REST APIs", "React", "Predictive Analytics", "Tableau"],
  },
  {
    role: "Technical Product Manager",
    company: "Errai Pasifik (part of loopup.com)",
    period: "Jul — Sep 2025",
    points: [
      "Led cross-functional teams of software engineers and quality assurance in Indonesia, while collaborating remotely with teams in the United Kingdom and United States.",
      "Successfully managed the transition from a monolithic architecture to microservices and managed the development of a new management portal, LoopUpOne.",
      "Applied agile methodologies and used Jira daily to create tickets, track progress, and manage ongoing tasks.",
      "Designed UI prototypes using Figma to support product development and stakeholder alignment.",
    ],
    skills: ["Product Management", "Microservices", "Agile / Jira", "Figma"],
  },
  {
    role: "Full-Stack Developer",
    company: "Universitas Islam Internasional Indonesia",
    period: "Feb — May 2025",
    points: [
      "Conducted user research to identify key pain points and requirements.",
      "Revamped the university's official website using Next.js.",
      "Redesigned UI/UX and built a comprehensive design system.",
      "Developed and deployed 20+ fully responsive web pages.",
    ],
    skills: ["Next.js", "React", "UI/UX Design", "Design System"],
  },
  {
    role: "Teaching Assistant of ICT4D, OS, Data & Network",
    company: "Faculty of Computer Science Universitas Indonesia",
    period: "Feb 2025 — Jan 2026",
    points: [
      "Assisted lecturers in preparing materials, grading, and mentoring 200+ students in ICT4D & Operating Systems & Data Communication Network courses.",
      "Conducted study group sessions to help students prepare for assignments and exams.",
      "Assisted lectures in presenting and teaching students specifically about how technology can be used to improve societal well-being and support the SDGs.",
      "Guided students in applying ICT strategies to solve real-world development challenges through study case and group assignments.",
    ],
    skills: ["Mentoring", "Operating Systems", "Networking", "ICT4D"],
  },
  {
    role: "AI Engineer Scholar",
    company: "Laskar AI (by NVIDIA and Lintasarta)",
    period: "Jan — May 2025",
    points: [
      "Selected as one of the scholars from 1,600+ applicants.",
      "Completed intensive training in data analytics, data science, Python programming, machine learning, and artificial intelligence.",
      "Built hands-on projects including sentiment analysis, image classification, data analytics, and interactive dashboards with Streamlit.",
      "Developed RecycleLens, an AI-powered web app that classifies garbage from camera input and provides recycling tips and environmental impact insights.",
    ],
    skills: ["Python", "Machine Learning", "Streamlit", "Computer Vision"],
  },
];

export type Project = {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  tags: string[];
  readMoreHref?: string;
};

export const projects: Project[] = [
  {
    id: "draw-and-say",
    name: "Draw & Say",
    description:
      "Draw something, then listen to how it's pronounced! A fun and simple game for kids to learn pronunciation.",
    coverImage: "/cover/drawsay.png",
    tags: ["SwiftUI", "CoreHaptics", "UIKit", "AVFoundation"],
    readMoreHref: "#",
  },
  {
    id: "beaming",
    name: "Beaming",
    description:
      "Helping deaf and hard-of-hearing people know who is speaking and follow every conversation.",
    coverImage: "/cover/beaming.png",
    tags: ["SwiftUI", "AVFoundation", "Speech", "Network", "Observation", "UIKit"],
    readMoreHref: "#",
  },
  {
    id: "pawtap",
    name: "PawTap",
    description:
      "A short, playful game with a little competition, a little calm, and plenty of meows. Simple fun that helps people connect.",
    coverImage: "/cover/pawtap.png",
    tags: ["SwiftUI", "CoreHaptics", "UIKit", "AVFoundation"],
    readMoreHref: "#",
  },
  {
    id: "citrus",
    name: "Citrus",
    description:
      "IoT system designed to automate the sorting and grading of oranges based on their physical quality. It combines computer vision, sensors, and automated mechanical sorting to evaluate each orange in real time and categorize it into predefined grades.",
    coverImage: "/cover/citrus.png",
    tags: [
      "SwiftUI",
      "CoreML",
      "Vision",
      "ESP32",
      "C++",
      "MQTT",
      "HiveMQ Cloud",
      "Combine",
      "Swift Charts",
      "UIKit",
      "AVFoundation",
    ],
    readMoreHref: "#",
  },
  {
    id: "muscleup",
    name: "MuscleUp",
    description:
      "MuscleUp is a fitness tracking app that automatically logs your workouts through your Apple Watch. It tracks your exercises, reps, sets, and weights effortlessly while giving you detailed insights into your performance over time. By visualizing your progress, MuscleUp helps you stay consistent, train smarter, and maximize your gym growth.",
    coverImage: "/cover/muscleup.png",
    tags: [
      "Swift",
      "SwiftUI",
      "Swift Charts",
      "Foundation",
      "Combine",
      "Core Motion",
      "Watch Connectivity",
    ],
    readMoreHref: "#",
  },
];

export type ChecklistItem = {
  id: string;
  label: string;
  completed: boolean;
};

export const initialChecklist: ChecklistItem[] = [
  { id: "1", label: "Browse the homepage", completed: true },
  { id: "2", label: "Try drawing on a photo", completed: false },
  { id: "3", label: "Check out my work", completed: false },
  { id: "4", label: "Play flappy bird in desktop", completed: false },
  { id: "5", label: "Try to go to the footer", completed: false },
  { id: "6", label: "Stay hydrated", completed: true },
];

export type Writing = {
  title: string;
  snippet: string;
  readTime: string;
  href: string;
};

export const writings: Writing[] = [
  {
    title: "Article Title One",
    snippet:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    readTime: "4 MIN READ",
    href: "#",
  },
  {
    title: "Article Title Two",
    snippet:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...",
    readTime: "8 MIN READ",
    href: "#",
  },
];

export const latestChangelog = {
  title: "Sticky Navbar, Bundle Optimizations & Canvas",
  date: "Mar 30, 2026",
  version: "V6.27.5",
};

import type { Category, Project } from "@/types/project";

export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "youtube", label: "YouTube Editing" },
  { id: "reels", label: "Reels & Shorts" },
  { id: "cinematic", label: "Cinematic" },
  { id: "brand", label: "Brand Commercials" },
  { id: "promo", label: "Promotional" },
];

export const categoryLabel = (c: Category) => CATEGORIES.find((x) => x.id === c)?.label ?? c;

/*
  HOW TO ADD YOUR REAL WORK
  1. Put the thumbnail in public/images/work/ and the video in public/videos/ (MP4, H.264).
  2. Replace a placeholder below (or copy one) and fill in your own details:
     thumbnail: "/images/work/my-edit.jpg",
     videoUrl:  "/videos/my-edit.mp4",
  Only list tools you actually used. Never add client names unless you have permission.
*/
export const PROJECTS: Project[] = [
  { slug: "quiet-hours", 
    title: "Quiet Hours", 
    category: "youtube", 
    description: "Placeholder: long-form pacing, chaptering and clean sound.", 
    tools: ["Premiere Pro"], 
    videoUrl: null, 
    thumbnail: null, 
    gradient: "linear-gradient(140deg,#171717,#4a4339 60%,#c9c2b8)", 
    featured: true, 
    order: 1},

  { slug: "My Transition reel", 
    title: "My Transition Reel", 
    category: "reels", 
    description: "Placeholder: long-form pacing, chaptering and clean sound.", 
    tools: ["Capcut"], 
    videoUrl: "/public/video/My reel .mp4", 
    thumbnail: null, 
    gradient: "linear-gradient(140deg,#171717,#4a4339 60%,#c9c2b8)", 
    featured: true, 
    order: 3 },

  { slug: "Transition Reel Bom Diggy Diggy", 
    title: "Transition Reel Bom Diggy Diggy", 
    category: "reels", 
    description: "Placeholder: vertical, rhythm-driven cuts built for retention.", 
    tools: ["Premiere Pro"], 
    videoUrl: "/videos/Bom Diggy.mp4", 
    thumbnail: "/image/work/Bom-Diggy-Thumbnail.jpg", 
    gradient: "linear-gradient(200deg,#858585,#171717 70%)", 
    featured: true, 
    order: 2 },

  { slug: "slow-light", 
    title: "Slow Light", 
    category: "cinematic", 
    description: "Placeholder: a mood-led short with careful color and sound.", 
    tools: ["Premiere Pro", "Lightroom"], 
    videoUrl: null, 
    thumbnail: null, 
    gradient: "linear-gradient(120deg,#0B0B0B,#5b5247 55%,#c9c2b8)", 
    featured: true, 
    order: 3 },
    
  { slug: "product-unboxed", 
    title: "Product, Unboxed", 
    category: "brand", 
    description: "Placeholder: a clean product film.", 
    tools: ["Premiere Pro"], 
    videoUrl: null, 
    thumbnail: null, 
    gradient: "linear-gradient(160deg,#c9c2b8,#858585 55%,#0B0B0B)", 
    featured: true, 
    order: 4 },

  { slug: "the-launch",
    title: "The Launch", 
    category: "promo", 
    description: "Placeholder: a concise promo built around one clear message.", 
    tools: ["Premiere Pro", "CapCut"], 
    videoUrl: null, 
    thumbnail: null, 
    gradient: "linear-gradient(110deg,#2a2621,#8a8174 70%,#F5F3EE)", 
    featured: true, 
    order: 5 },

  { slug: "my-first-edit",
    title: "Cinematic Gym Transition Reel",
    category: "reels",
    description: "A reel make for fun.",
    tools: ["Capcut"],
    videoUrl: "/videos/INstagram reel.mp4",
    thumbnail: "/image/work/Cinematic Gym Transition.jpg",
    gradient: "linear-gradient(140deg,#171717,#4a4339 60%,#c9c2b8)",
    featured: true,
    order: 3 },

];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const sortedProjects = () => [...PROJECTS].sort((a, b) => a.order - b.order);

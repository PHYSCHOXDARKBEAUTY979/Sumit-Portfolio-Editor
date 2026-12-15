import type { AboutContent, Service, Step, Testimonial, Tool } from "@/types/content";

// Editable copy. Replace placeholders with your own words.
export const SERVICES: Service[] = [
  { id: "youtube", name: "YouTube Video Editing", summary: "Story-first edits that keep viewers watching.", deliverables: ["Rough and final cut", "Captions and graphics", "Thumbnail support"] },
  { id: "reels", name: "Instagram Reels & Shorts", summary: "Fast, vertical edits with strong hooks.", deliverables: ["Vertical cuts", "Captions", "Music and sound sync"] },
  { id: "cinematic", name: "Cinematic Video Editing", summary: "Mood, rhythm and image carry the story.", deliverables: ["Narrative edit", "Grade", "Sound mix"] },
  { id: "promo", name: "Promotional Videos", summary: "Clear messaging for brands and businesses.", deliverables: ["Promo edit", "Platform versions", "Titles and graphics"] },
  { id: "color", name: "Color Grading", summary: "Consistent, intentional color across a project.", deliverables: ["Primary grade", "Look development", "Shot matching"] },
  { id: "sound", name: "Sound Design", summary: "Audio that supports the picture.", deliverables: ["Dialogue cleanup", "Sound effects", "Music balance"] },
];

export const ABOUT: AboutContent = {
  heading: "Behind every frame, there is a story.",
  quote: "Good editing is felt, not noticed.",
  intro: [
    "I’m Sumit Mitra, an independent video editor from India. I shape raw footage into clear, emotional stories for creators, brands and businesses.",
    "I’m building my client base one project at a time. This text is a placeholder for your own introduction.",
  ],
  philosophy: "Placeholder: write your editing philosophy here.",
  interests: "Placeholder: your creative interests.",
  approach: "Placeholder: how you work with clients.",
  goals: "Placeholder: your professional goals.",
  photoUrl: "/image/work/Sumit.png",
};

// Your real tools. No skill percentages or certifications.
export const TOOLS: Tool[] = [
  { name: "Premiere Pro", abbr: "Pr", description: "Video editing" },
  { name: "CapCut", abbr: "Cc", description: "Fast social edits" },
  { name: "Lightroom", abbr: "Lr", description: "Photo editing and color" },
];

export const PROCESS: Step[] = [
  { n: "01", title: "Discover", text: "Understand the project and creative direction." },
  { n: "02", title: "Create", text: "Build the edit and develop the story." },
  { n: "03", title: "Refine", text: "Review, polish and improve the result." },
  { n: "04", title: "Deliver", text: "Provide the final approved video." },
];

// Genuine testimonials only. Empty = section is hidden automatically.
export const TESTIMONIALS: Testimonial[] = [];

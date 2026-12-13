export type Category = "youtube" | "reels" | "cinematic" | "brand" | "promo";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  description: string;
  tools: string[];
  details?: string;
  videoUrl: string | null; // null = placeholder until real video is added
  thumbnail: string | null; // null = gradient placeholder
  gradient: string; // placeholder look only
  featured: boolean;
  order: number;
}

import { z } from "zod";

export const PROJECT_TYPES = ["YouTube editing", "Reels & Shorts", "Cinematic video", "Promotional / brand video", "Color grading", "Sound design"] as const;

// Shared by the browser form and the API route.
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().max(254).email("Please enter a valid email."),
  projectType: z.enum(PROJECT_TYPES, { message: "Please choose a project type." }),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  description: z.string().trim().min(10, "Please add a few details (10+ characters).").max(3000),
  deadline: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date.").optional().or(z.literal("")),
});
export type ContactInput = z.infer<typeof contactSchema>;

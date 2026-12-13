export interface Service { id: string; name: string; summary: string; deliverables: string[] }
export interface Tool { name: string; abbr: string; description: string }
export interface Step { n: string; title: string; text: string }
export interface Testimonial { name: string; feedback: string; projectType: string; imageUrl?: string }
export interface AboutContent { heading: string; quote: string; intro: string[]; philosophy: string; interests: string; approach: string; goals: string; photoUrl: string | null }

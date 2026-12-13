import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import VideoPlayer from "@/components/portfolio/VideoPlayer";
import { categoryLabel, getProject, sortedProjects } from "@/lib/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sortedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/work/${p.slug}` }, openGraph: { title: p.title, description: p.description } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const all = sortedProjects();
  const next = all[(all.findIndex((x) => x.slug === p.slug) + 1) % all.length];

  return (
    <main className="mx-auto w-[min(1280px,100%-40px)] pb-24 pt-32">
      <Link href="/#work" className="eyebrow border-b border-line pb-1">← All work</Link>
      <p className="eyebrow mt-10">{categoryLabel(p.category)}</p>
      <h1 className="mb-10 mt-3 font-display text-[clamp(2.6rem,9vw,7rem)] leading-none">{p.title}</h1>
      <VideoPlayer src={p.videoUrl} poster={p.thumbnail} label="project video" gradient={p.gradient} />
      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <p className="max-w-[52ch] text-lg md:col-span-7">{p.description}</p>
        <dl className="md:col-span-4 md:col-start-9">
          <dt className="eyebrow">Tools</dt>
          <dd className="mb-6 mt-2">{p.tools.join(" · ")}</dd>
          {p.details && (<><dt className="eyebrow">Details</dt><dd className="mt-2">{p.details}</dd></>)}
        </dl>
      </div>
      <Link href={`/work/${next.slug}`} className="mt-20 block border-t border-line pt-6">
        <span className="eyebrow">Next project</span>
        <span className="mt-2 block font-display text-[clamp(2rem,6vw,4rem)] leading-tight transition-transform hover:translate-x-2">{next.title} →</span>
      </Link>
    </main>
  );
}

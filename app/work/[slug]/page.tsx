import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import PageTransition from "@/components/PageTransition";
import JsonLd from "@/components/JsonLd";
import { siteUrl } from "@/lib/site";
import { getProject, profile, projects } from "@/lib/data";

// Pre-render every case study at build time (unknown slugs hit notFound() below)
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case study`,
    description: project.blurb,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", url: `/work/${slug}`, title: `${project.title} — Case study`, description: project.blurb },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <PageTransition>
      <div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.blurb,
            codeRepository: `${profile.github}/${project.repo}`,
            programmingLanguage: project.tags,
            dateCreated: String(project.year),
            author: { "@type": "Person", name: profile.name, url: siteUrl },
            url: `${siteUrl}/work/${project.slug}`,
            image: `${siteUrl}/work/${project.slug}/opengraph-image`,
          }}
        />
        <CaseStudy project={project} index={index} total={projects.length} next={next} />
      </div>
    </PageTransition>
  );
}

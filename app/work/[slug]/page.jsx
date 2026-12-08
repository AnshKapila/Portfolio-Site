import { ProjectPage } from "../../../src/views/ProjectPage";
import { projects } from "../../../src/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);
  if (!project) return { title: "Not Found" };

  const title = project.seoTitle || `${project.title} | Intent Studios`;
  const description =
    project.seoDescription ||
    (project.overviewDescription
      ? project.overviewDescription.replace(/\s+/g, " ").trim().slice(0, 155) + "..."
      : `${project.title} — ${project.listTitle || "Case Study"} by Intent Studios.`);
  const keywords = project.seoKeywords || project.tags;
  const url = `/work/${project.slug}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: `https://intentstudios.in${url}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function Page() {
  return <ProjectPage />;
}

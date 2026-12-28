import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { projects, number, contact } from "@/data/portfolio";
import { Art, Brand, Icon, Outbound } from "@/components/ui";
import { BackToWork } from "@/components/WorkLinks";
import { metadataFor } from "@/data/seo";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find(item => item.slug === params.slug);
  if (!project) notFound();
  return metadataFor(project.title + " — DIMAS.DEV", project.overview,
    "/projects/" + project.slug, "/art/case-" + project.slug + ".webp");
}

export default function Study({ params }: Props) {
  const index = projects.findIndex(item => item.slug === params.slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const story = [
    ["Project overview", project.overview], ["The problem", project.problem],
    ["My role", project.role], ["Design & development process", project.process],
    ["Technology stack", project.stack.join("   /   ")], ["Final result", project.result],
    ["Challenges & learnings", project.learnings],
    ["Website / GitHub", <div className="case-actions flex flex-wrap" key="actions">
      {project.actions.map(({ target, label }) =>
        <Outbound href={contact[target]} key={target} className="text-link">{label}<Icon /></Outbound>)}
    </div>],
  ] as const;

  return <div className="shell case">
    <a className="skip" href="#study">Skip to project</a>
    <header className="mast flex justify-between"><Brand /><BackToWork /></header>
    <main id="study" tabIndex={-1}>
      <div className="case-title" data-slug={project.slug}>
        <p className="meta text-ice">{number(index)} &nbsp; / &nbsp; {project.status}</p>
        <h1>{project.title}</h1>
        <p className="text-muted">{project.category}</p>
      </div>
      <div className="case-art">
        <Image className="blurred" priority alt="" src={`/art/case-${project.slug}.webp`} fill />
        <Art priority alt={project.alt} name={project.slug} />
      </div>
      {story.map(([title, body], i) => <section key={title} className="story">
        <h2 className="meta text-ice">{number(i)} &nbsp; / &nbsp; {title}</h2>
        {typeof body === "string" ? <p>{body}</p> : body}
      </section>)}
      <a className="next-project" href={`/projects/${next.slug}`}>
        <span className="meta text-ice">09 &nbsp; / &nbsp; Next Project</span>
        <span className="title-line"><strong className="display">{next.title}</strong><span className="ring"><Icon /></span></span>
      </a>
    </main>
  </div>;
}

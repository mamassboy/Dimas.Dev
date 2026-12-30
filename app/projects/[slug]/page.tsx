import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Fragment } from "react";
import { projects, number, contact, type Project } from "@/data/portfolio";
import { Art, Brand, Icon, Outbound, Stack } from "@/components/ui";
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

function ProjectLinks({ actions, className }: { actions: Project["actions"]; className: string }) {
  return <div className="case-actions flex flex-wrap">
    {actions.map(({ target, label }) =>
      <Outbound href={contact[target]} key={target} className={className}>{label}<Icon /></Outbound>)}
  </div>;
}

function ProductPreview({ views, actions }: {
  views: NonNullable<Project["views"]>;
  actions: Project["actions"];
}) {
  return <fieldset className="case-views">
    <legend className="sr-only">Product preview</legend>
    {views.map(({ label, image, alt }, i) =>
      <Fragment key={image}>
        <input className="sr-only" type="radio" name="preview" id={image} defaultChecked={i === 0} />
        <label htmlFor={image}>{label}</label>
        <Image src={`/art/${image}.webp`} width={1440} height={760} alt={alt} priority={i === 0} />
      </Fragment>
    )}
    <ProjectLinks actions={actions} className="pill" />
  </fieldset>;
}

export default function Study({ params }: Props) {
  const index = projects.findIndex(item => item.slug === params.slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const story = project.views ? [
    ["My role", project.role], ["The challenge", project.problem],
    ["Interaction design", project.process], ["Rendering & motion", project.learnings],
    ["Final result", project.result],
  ] as const : [
    ["Project overview", project.overview], ["The problem", project.problem],
    ["My role", project.role], ["Design & development process", project.process],
    ["Technology stack", project.stack.join("   /   ")], ["Final result", project.result],
    ["Challenges & learnings", project.learnings],
    ["Website / GitHub", <ProjectLinks actions={project.actions} className="text-link" key="actions" />],
  ] as const;

  return <div className="shell case">
    <a className="skip" href="#study">Skip to project</a>
    <header className="mast flex justify-between"><Brand /><BackToWork /></header>
    <main id="study" tabIndex={-1} className={project.views ? "interactive-case" : undefined}>
      <div className="case-header">
        <div className="case-title" data-slug={project.slug}>
          <p className="meta text-ice">{number(index)} &nbsp; / &nbsp; {project.status}</p>
          <h1>{project.title}</h1>
          <p className="text-muted">{project.views ? project.overview : project.category}</p>
          {project.views && <Stack items={project.stack} />}
        </div>
        {project.views ? <ProductPreview views={project.views} actions={project.actions} /> :
          <div className="case-art">
            <Image className="blurred" priority alt="" src={`/art/case-${project.slug}.webp`} fill />
            <Art priority alt={project.alt} name={project.slug} />
          </div>}
      </div>
      {story.map(([title, body], i) => <section key={title} className="story">
        <h2 className="meta text-ice">{number(i)} &nbsp; / &nbsp; {title}</h2>
        {typeof body === "string" ? <p>{body}</p> : body}
      </section>)}
      <a className="next-project" href={`/projects/${next.slug}`}>
        <span className="meta text-ice">{number(story.length)} &nbsp; / &nbsp; Next Project</span>
        <span className="title-line"><strong className="display">{next.title}</strong><span className="ring"><Icon /></span></span>
      </a>
    </main>
  </div>;
}

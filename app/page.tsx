import Image from "next/image";
import { contact, experiments, expertise, journey, number, profile, projects } from "@/data/portfolio";
import Navigation from "@/components/Navigation";
import Expertise from "@/components/Expertise";
import Motion from "@/components/Motion";
import { WorkLink } from "@/components/WorkLinks";
import { Art, Icon, Index, Outbound, Signature, Stack, Talk } from "@/components/ui";

const messages = ["Open to new projects", "Web development", "Machine learning", "Based in Indonesia"];

// Keep the first case study in the large center crop of the reel.
const featured = projects[0];
const reelColumns = [
  ["dc-technologies", "hotel-booking-prediction", "fraud-detection"],
  ["fraud-detection", featured.slug, "dc-technologies"],
  ["hotel-booking-prediction", "ngundang", "leven-barber"],
];

function Reel() {
  return <div className="reel">
    <div className="crop" role="img" aria-label={`A collage of selected projects centered on ${featured.title}.`}>
      <div className="reel-media">
        <div className="collage" aria-hidden="true">
          {reelColumns.map(column =>
            <div className="strip" key={column[0]}>{column.map((slug, i) =>
              <div className="tile" key={i}><Art name={slug} alt="" priority={slug === featured.slug} /></div>)}
            </div>
          )}
        </div>
      </div>
    </div>
    <div className="seal" data-loop><Art name="seal" alt="Dimas Arya Arjuna, creative developer" priority /></div>
  </div>;
}

function Hero() {
  return <section aria-labelledby="wordmark" className="hero">
    <div className="hero-grid grid-page">
      <h1 id="wordmark" aria-label="DIMAS.DEV">
        <span><Image priority src="/art/dimas.svg" width={656} height={175} alt="DIMAS" /></span>
        <span><Image priority src="/art/dev.svg" width={462} height={172} alt=".DEV" /></span>
      </h1>
      <div className="intro">
        <Icon name="globe" />
        <p className="display uppercase">Founder at DC Technologies<br />Web Developer &amp; ML Enthusiast</p>
        <p className="text-muted">{profile.introduction}</p>
      </div>
    </div>
    <a className="scroll-link meta" href="#expertise"><Icon /> Scroll</a>
    <Reel />
    <div className="marquee" data-loop>
      <div className="track">{[0, 1].map(copy =>
        <ul key={copy} aria-hidden={copy > 0}>{messages.map(message => <li key={message}>{message}</li>)}</ul>
      )}</div>
      <Motion />
    </div>
  </section>;
}

function Work() {
  return <section id="projects" tabIndex={-1}>
    <Index>Selected Work</Index>
    <p className="selection">My work in web development, product design and machine learning.</p>
    <div className="gallery">
      {projects.map((project, index) =>
        <WorkLink key={project.slug} slug={project.slug}>
          <div className="crop"><Art name={project.slug} alt={project.alt} /></div>
          <p className="meta text-ice">{number(index)} &nbsp; / &nbsp; {project.status}</p>
          <div className="title-line">
            <h3>{project.title}</h3><span className="ring"><Icon /></span>
          </div>
          <p className="category">{project.category}</p>
          <Stack items={project.stack} />
        </WorkLink>)}
    </div>
  </section>;
}

function About() {
  return <section id="about" tabIndex={-1}>
    <Index>Who I Am</Index>
    <div className="about">
      <p className="display place"><Signature name="place">Based in<br />Medan, ID.</Signature></p>
      <Image src="/art/silver.webp" width={1000} height={668} alt="Brushed silver DAA monogram" className="silver" />
      <p className="display roles"><Signature name="roles">Developer.<br />Founder.<br />Lifelong Learner.</Signature></p>
      <div className="bio">{profile.biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      <ul className="tools flex flex-wrap gap-2">{profile.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
    </div>
    <div className="profile-actions flex flex-wrap">
      {profile.resume ? <Outbound className="pill" href={profile.resume}>Download Resume</Outbound>
        : <button className="pill" disabled title="Resume not yet available">Download Resume</button>}
      <Outbound className="pill" href={contact.github}>Explore GitHub</Outbound>
    </div>
  </section>;
}

function Lab() {
  return <section id="lab" tabIndex={-1}>
    <Index>Intelligence Lab</Index>
    <div className="experiments">{experiments.map(({ title, method, category, result, matrix }, i) =>
      <details key={title}>
        <summary>
          <span className="meta text-ice">{number(i)}</span>
          <span className="experiment-name">{title}</span>
          <span className="method">{method}</span>
          <span className="type">{category}</span>
          <Icon />
        </summary>
        <div className="result">
          <p>{result}</p>
          {matrix && <table>
            <caption>Test confusion matrix</caption>
            <thead><tr><th scope="col">Actual</th><th scope="col">Predicted kept</th><th scope="col">Predicted cancelled</th></tr></thead>
            <tbody>{matrix.map((row, index) => <tr key={index}>
              <th scope="row">{index === 0 ? "Kept" : "Cancelled"}</th>
              {row.map(value => <td key={value}>{value.toLocaleString("en-US")}</td>)}
            </tr>)}</tbody>
          </table>}
        </div>
      </details>)}</div>
  </section>;
}

function Journey() {
  return <section id="experience" tabIndex={-1}>
    <Index>Professional Journey</Index>
    <div className="journey grid-page">{journey.map(([category, title, location, description], i) =>
      <article key={category}>
        <p className="meta text-ice">{number(i)} &nbsp; / &nbsp; {category}</p>
        <h3>{title}</h3>
        <p className="org">{location}</p>
        <p className="text-muted">{description}</p>
      </article>)}</div>
  </section>;
}

function Building() {
  const dc = projects.find(project => project.slug === "dc-technologies")!;
  const invitations = projects.find(project => project.slug === "ngundang")!;
  return <section id="building" tabIndex={-1}>
    <Index>Currently Building</Index>
    <div className="building">
      <article>
        <Outbound href={contact.website}>
          <div className="crop"><Art name="agency" alt="DC monogram on blue folds" /></div>
          <h3>{dc.title}<Icon /></h3>
        </Outbound>
        <p>Building websites and digital products for businesses ready to grow online.</p>
        <Outbound href={contact.services} className="text-link">Discuss a project</Outbound>
      </article>
      <article>
        <a href={`/projects/${invitations.slug}`}>
          <div className="crop"><Art name="invitations" alt="Ngundang wedding stationery with white orchids" /></div>
          <h3>{invitations.title}<Icon /></h3>
        </a>
        <p>Exploring a more personal way to share wedding invitations through digital experiences.</p>
      </article>
    </div>
  </section>;
}

const profiles = [
  ["LinkedIn", contact.linkedin], ["Instagram", contact.instagram], ["GitHub", contact.github],
  ["DC Technologies", contact.website], ["Lynk.id", contact.services], ["Email", contact.email],
];

function Contact() {
  return <footer id="contact" tabIndex={-1}>
    <Index>Contact</Index>
    <Icon name="globe" />
    <p className="display"><Signature name="contact">Let&apos;s build<br />something.</Signature></p>
    <p className="invitation">Have a project in mind or an opportunity to discuss? I&apos;d love to hear from you.</p>
    <Talk />
    <div className="horizon">
      <div className="sky" aria-hidden="true" />
      <div className="credits meta">
        <small>© 2026 {profile.name}</small>
        <nav aria-label="Social and contact links">{profiles.map(([title, url]) =>
          <Outbound key={title} href={url}>{title}</Outbound>)}</nav>
        <a className="top" href="#home">Back to Top <Icon /></a>
      </div>
    </div>
  </footer>;
}

export default function Home() {
  return <div id="home" className="shell" tabIndex={-1}>
    <a className="skip" href="#content">Skip to content</a>
    <Navigation />
    <main id="content" tabIndex={-1}>
      <Hero />
      <section id="expertise" tabIndex={-1}>
        <Index>Expertise</Index>
        <Expertise />
        <noscript>
          {expertise.map(([title, description]) => <article className="static-skill" key={title}>
            <h3>{title}</h3><p>{description}</p>
          </article>)}
        </noscript>
      </section>
      <Work />
      <About />
      <Lab />
      <Journey />
      <Building />
    </main>
    <Contact />
  </div>;
}

import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Info } from "lucide-react";
import Button from "../components/Button";
import Placeholder from "../components/Placeholder";
import ProjectPreview from "../components/ProjectPreview";
import { GitHubIcon } from "../components/BrandIcons";
import { getProject, projects } from "../data/projects";
import { usePageMeta } from "../hooks/usePageMeta";
import NotFound from "./NotFound";
import styles from "./CaseStudy.module.css";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "contribution", label: "My contribution" },
  { id: "frontend", label: "Frontend implementation" },
  { id: "technologies", label: "Technologies" },
  { id: "features", label: "Features" },
  { id: "decisions", label: "Technical decisions" },
  { id: "screenshots", label: "Screenshots" },
  { id: "learned", label: "What I learned" },
  { id: "links", label: "Links" },
];

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);

  usePageMeta({
    title: project ? `${project.title} case study` : "Project not found",
    description: project?.summary,
    path: `/work/${slug}`,
    noindex: !project,
  });

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const note = project.redesignNote || project.modelNote;

  return (
    <article className={styles.page} aria-labelledby="case-title">
      <header className={`container ${styles.header}`}>
        <Link to="/#work" className={styles.back}>
          <ArrowLeft size={16} aria-hidden="true" /> All work
        </Link>

        <div className={styles.headGrid}>
          <div>
            <p className={styles.kicker}>
              <span className="mono">{project.number}</span>
              <span>{project.category}</span>
            </p>
            <h1 id="case-title" className={styles.title}>
              {project.title}
            </h1>
          </div>
          <p className={styles.summary}>{project.summary}</p>
        </div>

        <dl className={styles.facts}>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>
              {project.filters
                .map(
                  (f) =>
                    ({ frontend: "Frontend", fullstack: "Full-Stack", aiml: "AI/ML", blockchain: "Blockchain" })[f],
                )
                .join(", ")}
            </dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>
              {project.stack.length
                ? project.stack.slice(0, 3).join(", ") +
                  (project.stack.length > 3 ? " +" + (project.stack.length - 3) : "")
                : "To be confirmed"}
            </dd>
          </div>
          <div>
            <dt>Links</dt>
            <dd className={styles.factLinks}>
              {project.links.github ? (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              ) : (
                <span>GitHub: not added</span>
              )}
              {project.links.live ? (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                  Live demo
                </a>
              ) : (
                <span>No live demo yet</span>
              )}
            </dd>
          </div>
        </dl>

        {note && (
          <p className={styles.note}>
            <Info size={16} aria-hidden="true" />
            <span>{note}</span>
          </p>
        )}
      </header>

      <div className="container">
        <ProjectPreview project={project} size="hero" />
      </div>

      <div className={`container ${styles.body}`}>
        <nav className={styles.toc} aria-label="On this page">
          <p className="eyebrow">On this page</p>
          <ol>
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.content}>
          {!project.confirmed && (
            <p className={styles.draft}>
              <Info size={16} aria-hidden="true" />
              <span>
                Draft write-up. This case study is built from the project brief and is waiting on Ishika's review before
                publishing.
              </span>
            </p>
          )}

          <Block id="overview" n={1} title="Overview">
            <p>{project.overview}</p>
          </Block>

          <Block id="problem" n={2} title="Problem statement">
            <p>{project.problem}</p>
          </Block>

          <Block id="contribution" n={3} title="My contribution" highlight>
            <ul className={styles.checks}>
              {project.contribution.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Block>

          <Block id="frontend" n={4} title="Frontend implementation" highlight>
            <div className={styles.impl}>
              {project.frontend.map((f) => (
                <div key={f.title} className={styles.implItem}>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block id="technologies" n={5} title="Technologies">
            {project.stack.length > 0 && (
              <ul className={styles.stack}>
                {project.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            {!project.stackConfirmed && (
              <Placeholder className={styles.spaced}>
                {project.stack.length ? "Full technology list to be confirmed." : "Technology stack to be confirmed."}
              </Placeholder>
            )}
          </Block>

          <Block id="features" n={6} title="Important features">
            <ul className={styles.features}>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {project.metrics?.length > 0 && (
              <dl className={styles.metrics}>
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </Block>

          <Block id="decisions" n={7} title="Technical decisions">
            <div className={styles.impl}>
              {project.decisions.map((d) => (
                <div key={d.title} className={styles.implItem}>
                  <h3>{d.title}</h3>
                  <p>{d.body}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block id="screenshots" n={8} title="Screenshots">
            {project.screenshots.length ? (
              <div className={styles.shots}>
                {project.screenshots.map((s) => (
                  <figure key={s.src}>
                    <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
                    {s.caption && <figcaption>{s.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            ) : (
              <Placeholder>
                Real screenshots to be added. The image at the top of this page is an illustrative preview, not a
                screenshot of the project.
              </Placeholder>
            )}
          </Block>

          <Block id="learned" n={9} title="What I learned">
            <ul className={styles.checks}>
              {project.learned.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Block>

          <Block id="links" n={10} title="GitHub and live demo">
            <div className={styles.linkRow}>
              <Button
                href={project.links.github || undefined}
                icon={GitHubIcon}
                iconPosition="start"
                unavailable={project.links.github ? undefined : "Repository link not added yet"}
              >
                View on GitHub
              </Button>
              <Button
                href={project.links.live || undefined}
                variant="secondary"
                icon={ExternalLink}
                unavailable={project.links.live ? undefined : "No live demo available yet"}
              >
                Live demo
              </Button>
            </div>
          </Block>
        </div>
      </div>

      <div className="container">
        <Link to={`/work/${next.slug}`} className={styles.next}>
          <span className="eyebrow">Next project</span>
          <span className={styles.nextTitle}>
            {next.title} <ArrowRight size={28} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </article>
  );
}

function Block({ id, n, title, children, highlight = false }) {
  return (
    <section id={id} className={`${styles.block} ${highlight ? styles.highlight : ""}`} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className={styles.blockTitle}>
        <span className="mono">{String(n).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className={styles.blockBody}>{children}</div>
    </section>
  );
}

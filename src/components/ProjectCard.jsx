import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import ProjectPreview from "./ProjectPreview";
import { GitHubIcon } from "./BrandIcons";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project, featured = false }) {
  const { slug, number, title, category, status, summary, stack, links } = project;
  const caseStudy = `/work/${slug}`;

  return (
    <article className={`${styles.card} ${featured ? styles.featured : ""}`} aria-labelledby={`${slug}-title`}>
      <Link to={caseStudy} className={styles.media} tabIndex={-1} aria-hidden="true">
        <ProjectPreview project={project} />
      </Link>

      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.number}>{number}</span>
          <span className={styles.category}>{category}</span>
        </div>

        <h3 id={`${slug}-title`} className={styles.title}>
          <Link to={caseStudy} className={styles.titleLink}>
            {title}
          </Link>
        </h3>

        <p className={styles.summary}>{summary}</p>

        <ul className={styles.stack} aria-label="Technologies">
          {stack.length ? (
            stack.map((tech) => <li key={tech}>{tech}</li>)
          ) : (
            <li className={styles.stackMissing}>Stack to be confirmed</li>
          )}
        </ul>

        <div className={styles.footer}>
          <span className={styles.status}>
            <span
              className={styles.statusDot}
              data-status={status.toLowerCase().replace(/\s+/g, "-")}
              aria-hidden="true"
            />
            {status}
          </span>
          <div className={styles.links}>
            <Link to={caseStudy} className={styles.primaryLink}>
              View Case Study <ArrowUpRight size={16} aria-hidden="true" />
              <span className="visually-hidden">: {title}</span>
            </Link>
            {links.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconLink}
                aria-label={`${title} on GitHub (opens in a new tab)`}
              >
                <GitHubIcon size={18} />
              </a>
            )}
            {links.live && (
              <a
                href={links.live}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.iconLink}
                aria-label={`${title} live demo (opens in a new tab)`}
              >
                <ExternalLink size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

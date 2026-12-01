import { useMemo, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import ProjectCard from "../components/ProjectCard";
import { categories, projects } from "../data/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const counts = useMemo(
    () =>
      Object.fromEntries(
        categories.map((c) => [
          c.id,
          c.id === "all" ? projects.length : projects.filter((p) => p.filters.includes(c.id)).length,
        ]),
      ),
    [],
  );

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.filters.includes(filter))),
    [filter],
  );
  const activeLabel = categories.find((c) => c.id === filter)?.label;

  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className="container">
        <SectionHeader
          index="01"
          label="Work"
          id="work-title"
          title="Selected Work"
          subtitle="A collection of things I've built, explored and learned from."
        />

        <div className={styles.filters} role="group" aria-label="Filter projects by category">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={styles.filter}
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
              <span className={styles.count} aria-hidden="true">
                {counts[c.id]}
              </span>
              <span className="visually-hidden">, {counts[c.id]} projects</span>
            </button>
          ))}
        </div>

        <p className="visually-hidden" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
          {filter !== "all" ? ` in ${activeLabel}` : ""}.
        </p>

        <div className={styles.grid} data-filtered={filter !== "all"}>
          {visible.map((project, i) => (
            <Reveal
              key={project.slug}
              className={styles.item}
              data-featured={filter === "all" && i === 0}
              delay={(i % 2) * 140}
            >
              <ProjectCard project={project} featured={filter === "all" && i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

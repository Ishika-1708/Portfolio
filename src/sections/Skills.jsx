import { useMemo, useState } from "react";
import Reveal from "../components/Reveal";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { skillGroups, allSkills } from "../data/skills";
import { projects } from "../data/projects";
import { experience } from "../data/experience";
import styles from "./Skills.module.css";

const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const experienceById = Object.fromEntries(experience.map((e) => [e.id, e]));

export default function Skills() {
  const [group, setGroup] = useState("all");
  const [selected, setSelected] = useState("React");

  const groups = useMemo(() => (group === "all" ? skillGroups : skillGroups.filter((g) => g.id === group)), [group]);
  const skill = allSkills.find((s) => s.name === selected);

  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          index="02"
          label="Skills"
          id="skills-title"
          title="The craft behind the interface."
          subtitle="Grouped by how I use them. Select a skill to see where it shows up in my work."
        />

        <div className={styles.tabs} role="group" aria-label="Filter skills by category">
          <button type="button" className={styles.tab} aria-pressed={group === "all"} onClick={() => setGroup("all")}>
            Everything
          </button>
          {skillGroups.map((g) => (
            <button
              key={g.id}
              type="button"
              className={styles.tab}
              aria-pressed={group === g.id}
              onClick={() => setGroup(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className={styles.layout}>
          <div className={styles.groups}>
            {groups.map((g) => (
              <Reveal key={g.id} className={styles.group}>
                <div className={styles.groupHead}>
                  <h3 className={styles.groupTitle}>{g.label}</h3>
                  <p className={styles.groupLead}>{g.lead}</p>
                </div>
                <ul className={styles.skills}>
                  {g.skills.map((s) => (
                    <li key={s.name}>
                      <button
                        type="button"
                        className={styles.skill}
                        aria-pressed={selected === s.name}
                        onClick={() => setSelected(s.name)}
                        data-core={g.id === "core"}
                      >
                        {s.name}
                        {Boolean(s.projects?.length || s.experience?.length) && (
                          <span className={styles.used} aria-hidden="true" title="Used in projects" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
                {skill?.group === g.id && (
                  <div
                    className={`${styles.detail} ${styles.mobileOnly}`}
                    aria-live="polite"
                    aria-label="Selected skill"
                  >
                    <SkillDetail skill={skill} />
                  </div>
                )}
              </Reveal>
            ))}
          </div>

          <aside className={`${styles.detail} ${styles.desktopOnly}`} aria-live="polite" aria-label="Selected skill">
            {skill && <SkillDetail skill={skill} />}
          </aside>
        </div>
      </div>
    </section>
  );
}

function SkillDetail({ skill }) {
  const hasLinks = Boolean(skill.projects?.length || skill.experience?.length);
  return (
    <div key={skill.name} className={styles.detailInner}>
      <p className="eyebrow">{skillGroups.find((g) => g.id === skill.group)?.label}</p>
      <h3 className={styles.detailTitle}>{skill.name}</h3>
      <p className={styles.detailNote}>{skill.note}</p>

      <div className={styles.usedIn}>
        <p className={styles.usedLabel}>Where I've used it</p>
        {hasLinks ? (
          <ul>
            {skill.projects?.map((slug) => (
              <li key={slug}>
                <Link to={`/work/${slug}`}>
                  <span className="mono">{projectBySlug[slug].number}</span>
                  {projectBySlug[slug].title}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
            {skill.experience?.map((id) => (
              <li key={id}>
                <Link to="/#experience">
                  <span className="mono">Exp</span>
                  {experienceById[id].organization} internship
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.noLinks}>Coursework and personal practice, not yet in a featured project.</p>
        )}
      </div>
    </div>
  );
}

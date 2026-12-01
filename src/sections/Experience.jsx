import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import Placeholder from "../components/Placeholder";
import { experience } from "../data/experience";
import styles from "./Experience.module.css";

export default function Experience() {
  const list = useRef(null);

  // Each entry's timeline rule fills as the reader moves past it. Values go straight to a CSS
  // variable, so scrolling never re-renders the component.
  useEffect(() => {
    const root = list.current;
    if (!root) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.6;
      root.querySelectorAll("li").forEach((li) => {
        const r = li.getBoundingClientRect();
        const fill = Math.min(1, Math.max(0, (line - r.top) / r.height));
        li.style.setProperty("--fill", fill.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader index="04" label="Experience" id="experience-title" title="Where I've put it into practice." />

        <ol ref={list} className={styles.timeline}>
          {experience.map((item) => (
            <Reveal as="li" key={item.id} className={styles.entry}>
              <div className={styles.when}>
                {item.period ? (
                  <p className={styles.period}>{item.period}</p>
                ) : (
                  <Placeholder inline>Dates to be confirmed</Placeholder>
                )}
                {item.location && <p className={styles.location}>{item.location}</p>}
              </div>

              <span className={styles.marker} aria-hidden="true" />

              <div className={styles.body}>
                <h3 className={styles.role}>
                  {item.role ?? <Placeholder inline>Role title to be confirmed</Placeholder>}
                </h3>
                <p className={styles.org}>
                  {item.organization ?? (
                    <>
                      {item.organizationHint} <Placeholder inline>Organization details to be confirmed</Placeholder>
                    </>
                  )}
                </p>
                <ul className={styles.points}>
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className={styles.foot}>
                  <ul className={styles.tags} aria-label="Areas">
                    {item.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {item.project && (
                    <Link to={`/work/${item.project}`} className={styles.projectLink}>
                      Read the case study <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

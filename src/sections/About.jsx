import ProfilePhoto from "../components/ProfilePhoto";
import Reveal from "../components/Reveal";
import Placeholder from "../components/Placeholder";
import { profile } from "../data/profile";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.media}>
          <ProfilePhoto variant="about" caption={{ index: "Fig. 02", text: "Behind the pixels" }} />
        </div>

        <div className={styles.copy}>
          <p className={`eyebrow ${styles.label}`}>
            <span className="mono">03</span> About
          </p>
          <h2 id="about-title" className={styles.title}>
            A little about the person behind the pixels.
          </h2>

          <Reveal className={styles.prose}>
            <p className={styles.lead}>
              I'm a third-year Artificial Intelligence and Data Science student, and the part of software I keep coming
              back to is the interface: the screen someone actually touches.
            </p>
            <p>
              My degree gives me a lot of time with data and models. Somewhere along the way I realised I enjoyed
              building the thing that shows the result as much as producing the result itself. A prediction is only
              useful if someone can read it. That's what pulled me toward frontend development.
            </p>
            <p>
              Most of what I build is in React and JavaScript. I've made a search interface on top of the GitHub API, a
              solar energy dashboard connected to a FastAPI backend, and during internships I've worked on React
              frontends, Web3.js integrations and a forecast evaluation platform.
            </p>
            <p>
              I'm still curious about AI and emerging technology, and I like that my background lets me understand
              what's happening behind an interface, not just on top of it.
            </p>
            <p>
              When I'm learning something new, I build with it. I start small, get something working, then read the docs
              properly once I know which questions to ask. When I'm stuck, I break the problem down until one piece is
              small enough to solve.
            </p>
          </Reveal>

          <dl className={styles.details}>
            <div>
              <dt>Studying</dt>
              <dd>Artificial Intelligence and Data Science, third year</dd>
            </div>
            <div>
              <dt>Institution</dt>
              <dd>{profile.institution ?? <Placeholder inline>Institution to be added</Placeholder>}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Frontend development with React and JavaScript</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

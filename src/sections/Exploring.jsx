import { useState } from "react";
import { Plus } from "lucide-react";
import { exploring, exploringUpdated } from "../data/exploring";
import styles from "./Exploring.module.css";

export default function Exploring() {
  const [openId, setOpenId] = useState(exploring[0]?.id);

  return (
    <section id="exploring" className={styles.section} aria-labelledby="exploring-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.intro}>
            <p className={`eyebrow ${styles.label}`}>
              <span className="mono">05</span> Now
            </p>
            <h2 id="exploring-title" className={styles.title}>
              What I'm Exploring Right Now
            </h2>
            <p className={styles.updated}>Last updated {exploringUpdated}</p>
          </div>

          <ul className={styles.list}>
            {exploring.map((item, i) => {
              const open = openId === item.id;
              return (
                <li key={item.id} className={styles.item} data-open={open}>
                  <h3 className={styles.itemHeading}>
                    <button
                      type="button"
                      className={styles.trigger}
                      aria-expanded={open}
                      aria-controls={`explore-${item.id}`}
                      onClick={() => setOpenId(open ? null : item.id)}
                    >
                      <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={styles.topic}>{item.topic}</span>
                      <Plus size={18} className={styles.icon} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={`explore-${item.id}`} className={styles.panel} hidden={!open}>
                    <p>{item.now}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

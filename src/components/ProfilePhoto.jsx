import { useState } from "react";
import { ImageOff, UserRound } from "lucide-react";
import { profile } from "../data/profile";
import styles from "./ProfilePhoto.module.css";

/**
 * Editorial photo frame. Renders the real photo when supplied; otherwise a clearly
 * labelled empty frame. It never substitutes a generated or stock image.
 */
export default function ProfilePhoto({ caption, priority = false, variant = "hero" }) {
  const [failed, setFailed] = useState(false);
  const hasPhoto = Boolean(profile.photo) && !failed;

  return (
    <figure className={`${styles.figure} ${styles[variant]}`}>
      <div className={styles.frame}>
        {hasPhoto ? (
          <img
            src={profile.photo}
            alt={profile.photoAlt}
            className={styles.img}
            width="800"
            height="1000"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className={styles.empty} role="img" aria-label="Photo placeholder: profile photo to be added">
            {failed ? <ImageOff size={28} aria-hidden="true" /> : <UserRound size={28} aria-hidden="true" />}
            <span>{failed ? "Photo failed to load" : "Profile photo to be added"}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className={styles.caption}>
          <span className="mono">{caption.index}</span>
          <span>{caption.text}</span>
        </figcaption>
      )}
    </figure>
  );
}

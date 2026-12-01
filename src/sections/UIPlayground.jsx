import { useId, useMemo, useState } from "react";
import Reveal from "../components/Reveal";
import { ArrowRight, Check, Copy } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { useCopy } from "../hooks/useCopy";
import styles from "./UIPlayground.module.css";

/** Theme variations, limited to the site palette plus two neutral-friendly accents. */
const ACCENTS = [
  { id: "blue", label: "Blue", value: "#356AE6" },
  { id: "ink", label: "Ink", value: "#171918" },
  { id: "green", label: "Green", value: "#1F7A4D" },
  { id: "rust", label: "Rust", value: "#B4532A" },
];
const VARIANTS = ["solid", "outline", "ghost"];
const SIZES = ["sm", "md", "lg"];
const RADII = [
  { id: "0", label: "Square", value: 0 },
  { id: "4", label: "Subtle", value: 4 },
  { id: "8", label: "Soft", value: 8 },
];

export default function UIPlayground() {
  const [variant, setVariant] = useState("solid");
  const [size, setSize] = useState("md");
  const [radius, setRadius] = useState(4);
  const [accent, setAccent] = useState(ACCENTS[0]);
  const [surface, setSurface] = useState("light");
  const [withIcon, setWithIcon] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [label, setLabel] = useState("Get started");
  const [clicks, setClicks] = useState(0);

  const [handle, setHandle] = useState("");
  const [handleTouched, setHandleTouched] = useState(false);
  const [notify, setNotify] = useState(true);
  const [elevated, setElevated] = useState(true);
  const [copyStatus, copy] = useCopy();
  const uid = useId();

  const handleError = useMemo(() => {
    if (!handle) return "Username is required.";
    if (handle.length < 3) return "Use at least 3 characters.";
    if (!/^[a-z0-9-]+$/i.test(handle)) return "Use letters, numbers and hyphens only.";
    return "";
  }, [handle]);
  const showHandleError = handleTouched && handleError;

  // Ink on a dark surface would vanish, so it flips to the light ink for that combination.
  const inkOnDark = surface === "dark" && accent.id === "ink";
  const previewStyle = {
    "--pg-accent": inkOnDark ? "#ECEAE4" : accent.value,
    "--pg-on-accent": inkOnDark ? "#171918" : "#FFFFFF",
    "--pg-radius": `${radius}px`,
  };

  const code = `<Button
  variant="${variant}"
  size="${size}"${withIcon ? `\n  icon={ArrowRight}` : ""}${disabled ? `\n  disabled` : ""}
  style={{ "--accent": "${accent.value}", "--radius": "${radius}px" }}
>
  ${label || "Button"}
</Button>`;

  return (
    <section id="playground" className={styles.section} aria-labelledby="playground-title">
      <div className="container">
        <SectionHeader
          index="06"
          label="Playground"
          id="playground-title"
          title="Components, built to be poked at."
          subtitle="A few of the building blocks I make. Change the controls and the components, and the code, update live."
        />

        <Reveal className={styles.shell}>
          {/* Controls */}
          <div className={styles.controls} aria-label="Component controls" role="group">
            <Control label="Variant">
              <Segmented
                name={`${uid}-variant`}
                options={VARIANTS.map((v) => ({ id: v, label: v }))}
                value={variant}
                onChange={setVariant}
              />
            </Control>
            <Control label="Size">
              <Segmented
                name={`${uid}-size`}
                options={SIZES.map((v) => ({ id: v, label: v.toUpperCase() }))}
                value={size}
                onChange={setSize}
              />
            </Control>
            <Control label="Corners">
              <Segmented
                name={`${uid}-radius`}
                options={RADII.map((r) => ({ id: r.id, label: r.label }))}
                value={String(radius)}
                onChange={(id) => setRadius(Number(id))}
              />
            </Control>
            <Control label="Accent">
              <div className={styles.swatches} role="radiogroup" aria-label="Accent colour">
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    role="radio"
                    aria-checked={accent.id === a.id}
                    className={styles.swatch}
                    style={{ "--swatch": a.value }}
                    onClick={() => setAccent(a)}
                    aria-label={a.label}
                    title={a.label}
                  />
                ))}
              </div>
            </Control>
            <Control label="Surface">
              <Segmented
                name={`${uid}-surface`}
                options={[
                  { id: "light", label: "Light" },
                  { id: "dark", label: "Dark" },
                ]}
                value={surface}
                onChange={setSurface}
              />
            </Control>
            <div className={styles.inlineControls}>
              <Toggle label="Icon" checked={withIcon} onChange={setWithIcon} />
              <Toggle label="Disabled" checked={disabled} onChange={setDisabled} />
            </div>
            <Control label="Label" htmlFor={`${uid}-label`}>
              <input
                id={`${uid}-label`}
                className={styles.textInput}
                value={label}
                maxLength={24}
                onChange={(e) => setLabel(e.target.value)}
              />
            </Control>
          </div>

          {/* Stage */}
          <div className={styles.stage} data-surface={surface} style={previewStyle}>
            <div className={styles.stageGrid}>
              <div className={styles.demo}>
                <p className={styles.demoLabel}>Button</p>
                <div className={styles.buttonRow}>
                  <button
                    type="button"
                    className={`${styles.pgButton} ${styles[`v-${variant}`]} ${styles[`s-${size}`]}`}
                    disabled={disabled}
                    onClick={() => setClicks((c) => c + 1)}
                  >
                    {label || "Button"}
                    {withIcon && <ArrowRight size={size === "lg" ? 18 : 16} aria-hidden="true" />}
                  </button>
                  <span className={styles.clicks} aria-live="polite">
                    {clicks === 0 ? "Not clicked yet" : `Clicked ${clicks} ${clicks === 1 ? "time" : "times"}`}
                  </span>
                </div>
              </div>

              <div className={styles.demo}>
                <p className={styles.demoLabel}>Form field</p>
                <div className={styles.pgField}>
                  <label htmlFor={`${uid}-handle`}>Username</label>
                  <div
                    className={styles.prefixInput}
                    data-invalid={Boolean(showHandleError)}
                    data-valid={handleTouched && !handleError}
                  >
                    <span aria-hidden="true">@</span>
                    <input
                      id={`${uid}-handle`}
                      value={handle}
                      onChange={(e) => {
                        setHandle(e.target.value);
                        setHandleTouched(true);
                      }}
                      onBlur={() => setHandleTouched(true)}
                      aria-invalid={showHandleError ? true : undefined}
                      aria-describedby={`${uid}-handle-hint`}
                      autoComplete="off"
                      spellCheck="false"
                    />
                    {handleTouched && !handleError && <Check size={16} aria-hidden="true" />}
                  </div>
                  <p
                    id={`${uid}-handle-hint`}
                    className={showHandleError ? styles.hintError : styles.hint}
                    aria-live="polite"
                  >
                    {showHandleError || (handleTouched ? "Looks good." : "Letters, numbers and hyphens.")}
                  </p>
                </div>
              </div>

              <div className={styles.demo}>
                <p className={styles.demoLabel}>Card and toggles</p>
                <article className={styles.pgCard} data-elevated={elevated}>
                  <div className={styles.pgCardHead}>
                    <span className={styles.pgAvatar} aria-hidden="true">
                      {(handle || "you").slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <h3 className={styles.pgCardTitle}>@{handle && !handleError ? handle : "username"}</h3>
                      <p className={styles.pgCardMeta}>{notify ? "Notifications on" : "Notifications off"}</p>
                    </div>
                  </div>
                  <div className={styles.pgCardBody}>
                    <Toggle label="Email notifications" checked={notify} onChange={setNotify} accent />
                    <Toggle label="Elevated card" checked={elevated} onChange={setElevated} accent />
                  </div>
                </article>
              </div>
            </div>
          </div>

          {/* Code */}
          <div className={styles.code}>
            <div className={styles.codeHead}>
              <span className="mono">Button.jsx</span>
              <button type="button" className={styles.copyCode} onClick={() => copy(code)}>
                {copyStatus === "copied" ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                {copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Copy failed" : "Copy"}
              </button>
            </div>
            <pre>
              <code>{code}</code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Control({ label, htmlFor, children }) {
  return (
    <div className={styles.control}>
      {htmlFor ? (
        <label className={styles.controlLabel} htmlFor={htmlFor}>
          {label}
        </label>
      ) : (
        <span className={styles.controlLabel}>{label}</span>
      )}
      {children}
    </div>
  );
}

/** Segmented control built on native radio inputs, so arrow keys work out of the box. */
function Segmented({ name, options, value, onChange }) {
  return (
    <div className={styles.segmented}>
      {options.map((o) => (
        <label key={o.id} className={styles.segment}>
          <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}

/** Accessible switch: a real button with role="switch". */
function Toggle({ label, checked, onChange, accent = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`${styles.toggle} ${accent ? styles.toggleAccent : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span className={styles.track} aria-hidden="true">
        <span className={styles.thumb} />
      </span>
      <span>{label}</span>
    </button>
  );
}

import { useId, useRef, useState } from "react";
import Reveal from "../components/Reveal";
import { Link } from "react-router-dom";
import { CircleAlert, CircleCheck, Download, Info, LoaderCircle, Send } from "lucide-react";
import Button from "../components/Button";
import CopyEmail from "../components/CopyEmail";
import { GitHubIcon, LinkedInIcon } from "../components/BrandIcons";
import { contactConfig, profile } from "../data/profile";
import { sendContact, NotConfiguredError } from "../lib/sendContact";
import { LIMITS, validateContact } from "../lib/validateContact";
import styles from "./Contact.module.css";

const EMPTY = { name: "", email: "", message: "", website: "" };

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  // idle | sending | sent | error | unconfigured
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");
  const formRef = useRef(null);
  const statusRef = useRef(null);
  const uid = useId();
  const configured = Boolean(contactConfig.formspreeId);

  const update = (field) => (event) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    // Once a field has been visited, re-validate as the user types so errors clear promptly.
    if (touched[field]) setErrors(validateContact(next));
  };

  const blur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(values));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(found).length) {
      // Move focus to the first invalid field.
      const first = ["name", "email", "message"].find((f) => found[f]);
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      await sendContact({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        website: values.website,
      });
      setStatus("sent");
      setValues(EMPTY);
      setTouched({});
    } catch (err) {
      if (err instanceof NotConfiguredError) {
        setStatus("unconfigured");
      } else {
        setStatus("error");
        setServerError(err.message || "Something went wrong.");
      }
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const field = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange: update(name),
    onBlur: blur(name),
    "aria-invalid": touched[name] && errors[name] ? true : undefined,
    "aria-describedby": touched[name] && errors[name] ? `${uid}-${name}-error` : undefined,
  });

  const errorFor = (name) =>
    touched[name] && errors[name] ? (
      <p id={`${uid}-${name}-error`} className={styles.error}>
        <CircleAlert size={14} aria-hidden="true" /> {errors[name]}
      </p>
    ) : null;

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.intro}>
            <p className={`eyebrow ${styles.label}`}>
              <span className="mono">07</span> Contact
            </p>
            <h2 id="contact-title" className={styles.title}>
              Have an interesting opportunity? Let's talk.
            </h2>
            <p className={styles.lead}>
              I'm looking for frontend developer internships and entry-level frontend roles. The quickest way to reach
              me is email.
            </p>

            <div className={styles.channels}>
              <CopyEmail />
              <div className={styles.channelLinks}>
                <Button href={profile.github} variant="secondary" icon={GitHubIcon} iconPosition="start">
                  GitHub
                </Button>
                <Button
                  href={profile.linkedin || undefined}
                  variant="secondary"
                  icon={LinkedInIcon}
                  iconPosition="start"
                  unavailable={profile.linkedin ? undefined : "LinkedIn URL not added yet"}
                >
                  LinkedIn
                </Button>
                <Button
                  href={profile.resumeUrl || undefined}
                  variant="secondary"
                  icon={Download}
                  iconPosition="start"
                  external={false}
                  download={profile.resumeUrl ? "Ishika-Shukla-Resume.pdf" : undefined}
                  unavailable={profile.resumeUrl ? undefined : "Resume PDF not added yet"}
                >
                  Resume
                </Button>
              </div>
            </div>
          </div>

          <Reveal className={styles.formWrap} delay={120}>
            {!configured && (
              <p className={styles.notice}>
                <Info size={16} aria-hidden="true" />
                <span>
                  This form isn't connected to a sending service yet, so messages can't be delivered. Please use email
                  for now.
                </span>
              </p>
            )}

            <form
              ref={formRef}
              className={styles.form}
              onSubmit={onSubmit}
              noValidate
              aria-describedby={`${uid}-privacy`}
            >
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor={`${uid}-name`}>Name</label>
                  <input type="text" autoComplete="name" maxLength={LIMITS.name + 20} required {...field("name")} />
                  {errorFor("name")}
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${uid}-email`}>Email</label>
                  <input type="email" autoComplete="email" inputMode="email" required {...field("email")} />
                  {errorFor("email")}
                </div>
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label htmlFor={`${uid}-message`}>Message</label>
                  <span className={styles.counter} aria-hidden="true">
                    {values.message.trim().length} / {LIMITS.message}
                  </span>
                </div>
                <textarea rows={6} required {...field("message")} />
                {errorFor("message")}
              </div>

              {/* Honeypot: hidden from people and assistive tech, catches naive bots. */}
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor={`${uid}-website`}>Website</label>
                <input
                  id={`${uid}-website`}
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={update("website")}
                />
              </div>

              <div className={styles.actions}>
                <button
                  type="submit"
                  className={styles.submit}
                  disabled={status === "sending"}
                  aria-busy={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <LoaderCircle size={18} className={styles.spin} aria-hidden="true" /> Sending
                    </>
                  ) : (
                    <>
                      Send message <Send size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p id={`${uid}-privacy`} className={styles.privacy}>
                  {configured ? (
                    <>
                      Sent via {contactConfig.provider}. See the <Link to="/privacy">Privacy Policy</Link>.
                    </>
                  ) : (
                    <>
                      See the <Link to="/privacy">Privacy Policy</Link> for how messages are handled.
                    </>
                  )}
                </p>
              </div>

              <div ref={statusRef} tabIndex={-1} className={styles.statusRegion} role="status" aria-live="polite">
                {status === "sent" && (
                  <p className={`${styles.result} ${styles.success}`}>
                    <CircleCheck size={18} aria-hidden="true" />
                    <span>
                      <strong>Message sent.</strong> Thanks for getting in touch. I'll reply to the email you provided.
                    </span>
                  </p>
                )}
                {status === "error" && (
                  <p className={`${styles.result} ${styles.failure}`}>
                    <CircleAlert size={18} aria-hidden="true" />
                    <span>
                      <strong>Your message wasn't sent.</strong> {serverError} Your text is still in the form, so you
                      can try again{profile.email ? " or email me directly" : ""}.
                    </span>
                  </p>
                )}
                {status === "unconfigured" && (
                  <p className={`${styles.result} ${styles.failure}`}>
                    <Info size={18} aria-hidden="true" />
                    <span>
                      <strong>Not sent.</strong> The form isn't connected to a sending service yet, so nothing was
                      delivered.{" "}
                      {profile.email ? `Please email ${profile.email} instead.` : "Please reach out on GitHub for now."}{" "}
                      Your message is still in the form.
                    </span>
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

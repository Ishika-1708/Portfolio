const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = { name: 100, message: 5000, messageMin: 10 };

/** Returns an object of field -> error message. Empty object means valid. */
export function validateContact({ name, email, message }) {
  const errors = {};
  const n = name.trim();
  const e = email.trim();
  const m = message.trim();

  if (!n) errors.name = "Please enter your name.";
  else if (n.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;

  if (!e) errors.email = "Please enter your email address so I can reply.";
  else if (!EMAIL_RE.test(e))
    errors.email = "That email address doesn't look right. Check for typos, like a missing @ or domain.";

  if (!m) errors.message = "Please write a message.";
  else if (m.length < LIMITS.messageMin)
    errors.message = `Please add a little more detail (at least ${LIMITS.messageMin} characters).`;
  else if (m.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;

  return errors;
}

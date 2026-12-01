import { contactConfig } from "../data/profile";

export class NotConfiguredError extends Error {
  constructor() {
    super("Contact form is not connected to a sending service yet.");
    this.name = "NotConfiguredError";
  }
}

/**
 * Sends the contact form to Formspree. Resolves only when Formspree confirms receipt,
 * so the UI never shows "sent" for a message that went nowhere.
 */
export async function sendContact({ name, email, message, website }) {
  if (!contactConfig.formspreeId) throw new NotConfiguredError();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(contactConfig.formspreeId)}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      // `_gotcha` is Formspree's honeypot field: bots fill it, humans never see it.
      body: JSON.stringify({ name, email, message, _gotcha: website, _subject: `Portfolio message from ${name}` }),
      signal: controller.signal,
    });
    if (!res.ok) {
      let detail = "";
      try {
        const data = await res.json();
        detail = data?.errors?.map((e) => e.message).join(" ") ?? "";
      } catch {
        /* non-JSON error body */
      }
      throw new Error(detail || `The sending service returned an error (${res.status}).`);
    }
    return true;
  } catch (err) {
    if (err.name === "AbortError") throw new Error("The request timed out. Please try again.");
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

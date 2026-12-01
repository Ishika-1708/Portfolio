import { Link } from "react-router-dom";
import LegalLayout from "./LegalLayout";
import Placeholder from "../components/Placeholder";
import { contactConfig, profile } from "../data/profile";
import { usePageMeta } from "../hooks/usePageMeta";

/**
 * Written to describe what this site actually does. If you add analytics, cookies,
 * embeds or a different form provider, update this page in the same change.
 */
export default function Privacy() {
  usePageMeta({
    title: "Privacy Policy",
    description: "What information this portfolio website collects, why, and how it is handled.",
    path: "/privacy",
  });
  const formLive = Boolean(contactConfig.formspreeId);

  return (
    <LegalLayout title="Privacy Policy" updated="28 November 2026">
      <p>
        This is the personal portfolio website of {profile.name}. This page explains what information the site handles.
        It is a plain description of how the site works, not a claim of compliance with any specific law.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>There are no accounts, no advertising and no analytics or tracking scripts on this site.</li>
        <li>The site does not set cookies.</li>
        <li>The only personal information collected is what you choose to send through the contact form.</li>
      </ul>

      <h2>Contact form</h2>
      <p>
        If you use the contact form, you provide your <strong>name</strong>, <strong>email address</strong> and{" "}
        <strong>message</strong>. These are used only to read and reply to your message.
      </p>
      {formLive ? (
        <p>
          Form submissions are delivered by{" "}
          <a href={contactConfig.providerUrl} target="_blank" rel="noopener noreferrer">
            {contactConfig.provider}
          </a>
          , a third-party form service, which forwards them by email. {contactConfig.provider} processes and stores
          submissions under its own privacy policy. Messages are not sold, shared for marketing, or added to any mailing
          list.
        </p>
      ) : (
        <p>
          The contact form is not currently connected to a sending service, so information entered into it is not
          transmitted or stored anywhere. It stays in your browser until you leave the page.
        </p>
      )}
      <p>If you would like a message you sent to be deleted, ask using the contact details below.</p>

      <h2>Theme preference</h2>
      <p>
        If you switch between the light and dark theme, your choice is saved in your browser's local storage under the
        key <code>is-theme</code> so the site remembers it on your next visit. This value never leaves your device and
        you can clear it at any time through your browser settings.
      </p>

      <h2>Hosting and server logs</h2>
      <p>
        Like any website, the hosting provider may automatically record standard technical information such as IP
        address, browser type and the pages requested, for security and reliability.
      </p>
      <Placeholder>
        Hosting provider name and link to its privacy policy to be added once the site is deployed.
      </Placeholder>

      <h2>Fonts and external links</h2>
      <p>
        Fonts are served from this website itself, not from a third-party font service. Links to other sites such as
        GitHub and LinkedIn are governed by those sites' own privacy policies once you follow them.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent to{" "}
        {profile.email ? (
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        ) : (
          <Placeholder inline>email to be added</Placeholder>
        )}
        . See also the <Link to="/terms">Terms and Conditions</Link>.
      </p>
    </LegalLayout>
  );
}

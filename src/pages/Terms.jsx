import { Link } from "react-router-dom";
import LegalLayout from "./LegalLayout";
import Placeholder from "../components/Placeholder";
import { profile } from "../data/profile";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Terms() {
  usePageMeta({
    title: "Terms and Conditions",
    description: "Terms for using this portfolio website and its content.",
    path: "/terms",
  });

  return (
    <LegalLayout title="Terms and Conditions" updated="28 November 2026">
      <p>
        These terms apply to your use of this website, the personal portfolio of {profile.name}. By using the site you
        agree to them.
      </p>

      <h2>Purpose of the site</h2>
      <p>
        This site presents my work, skills and experience. It does not sell products or services, and nothing on it is
        an offer or contract.
      </p>

      <h2>Content and ownership</h2>
      <p>
        The text, design and code of this site, and the project descriptions and images, belong to me unless stated
        otherwise. You are welcome to view and share links to it. Please don't republish substantial parts of it as your
        own.
      </p>
      <p>
        Some projects were built during internships or for organisations. Names of those organisations are used only to
        describe my experience and do not imply endorsement.
      </p>

      <h2>Accuracy</h2>
      <p>
        I aim to describe my work accurately. Previews marked "Illustrative preview" are design sketches of the kind of
        interface a project has, not screenshots. Project status and details may change over time.
      </p>

      <h2>External links</h2>
      <p>
        The site links to external services such as GitHub and LinkedIn. I'm not responsible for their content or
        availability.
      </p>

      <h2>Contact form</h2>
      <p>
        Please use the contact form for genuine enquiries only. Don't use it to send spam, malicious content or anything
        unlawful. How form data is handled is described in the <Link to="/privacy">Privacy Policy</Link>.
      </p>

      <h2>No warranty</h2>
      <p>The site is provided as it is. I can't guarantee it will always be available or free of errors.</p>

      <h2>Changes</h2>
      <p>These terms may be updated. The date at the top shows when they last changed.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent to{" "}
        {profile.email ? (
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        ) : (
          <Placeholder inline>email to be added</Placeholder>
        )}
        .
      </p>
    </LegalLayout>
  );
}

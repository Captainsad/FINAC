import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How and why FinCalc uses cookies.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicy() {
  return (
    <ContentPage title="Cookie Policy" updated="[DATE]">
      <p>
        This Cookie Policy explains how [SITE NAME] uses cookies and similar
        technologies. It should be read alongside our Privacy Policy.
      </p>
      <h2>What cookies we use</h2>
      <ul>
        <li>
          <strong>Essential cookies</strong> &mdash; needed for the site to
          function.
        </li>
        <li>
          <strong>Analytics cookies</strong> &mdash; help us understand how
          visitors use the site so we can improve it.
        </li>
        <li>
          <strong>Advertising cookies</strong> &mdash; set by Google and partners
          to show relevant ads and measure performance.
        </li>
      </ul>
      <h2>Managing cookies</h2>
      <p>
        UK/EEA visitors are asked for consent before non-essential cookies are
        set, via our consent banner. You can also control cookies through your
        browser settings and opt out of personalised ads at
        adssettings.google.com.
      </p>
      <h2>Contact</h2>
      <p>Questions about cookies? Email [CONTACT EMAIL].</p>
    </ContentPage>
  );
}

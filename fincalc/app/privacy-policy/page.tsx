import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How FinCalc collects, uses and protects your data.",
  alternates: { canonical: "/privacy-policy" },
};

// NOTE: This is a solid starting template, not legal advice. Replace the
// bracketed placeholders and have a professional review it before launch,
// especially if you serve UK/EEA (GDPR) or California (CCPA) users.
export default function PrivacyPolicy() {
  return (
    <ContentPage title="Privacy Policy" updated="[DATE]">
      <p>
        This Privacy Policy explains how [SITE NAME] (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;) handles information when you visit [SITE URL]. By using
        the site you agree to the practices described here.
      </p>

      <h2>Information we collect</h2>
      <p>
        The numbers you enter into our calculators are processed entirely in your
        browser and are not sent to or stored on our servers. We do collect
        standard technical data automatically &mdash; such as your IP address,
        browser type, pages visited and referring site &mdash; through analytics
        and advertising cookies described below.
      </p>

      <h2>Cookies and advertising</h2>
      <p>
        We use cookies and similar technologies to run the site, measure traffic
        and serve advertising.
      </p>
      <ul>
        <li>
          Third-party vendors, including Google, use cookies to serve ads based
          on your prior visits to this and other websites.
        </li>
        <li>
          Google&rsquo;s use of advertising cookies enables it and its partners
          to serve ads to you based on your visits to our site and/or other
          sites on the internet.
        </li>
        <li>
          You can opt out of personalised advertising by visiting Google&rsquo;s
          Ads Settings (adssettings.google.com) and the Digital Advertising
          Alliance (aboutads.info/choices).
        </li>
      </ul>

      <h2>Your rights (GDPR / UK GDPR)</h2>
      <p>
        If you are in the UK or EEA you have the right to access, correct, delete
        or restrict processing of your personal data, and to object to
        processing or withdraw consent. For UK/EEA visitors we request consent
        for non-essential cookies through a consent management platform before
        such cookies are set. To exercise any right, contact us at [CONTACT
        EMAIL].
      </p>

      <h2>California residents (CCPA)</h2>
      <p>
        California residents may request disclosure of the personal information
        we collect and ask that it not be sold or shared. Contact us at [CONTACT
        EMAIL] to make a request.
      </p>

      <h2>Children&rsquo;s privacy</h2>
      <p>
        This site is not directed at children under 13 (or the minimum age in
        your jurisdiction) and we do not knowingly collect their data.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &ldquo;last
        updated&rdquo; date above reflects the latest version.
      </p>

      <h2>Contact</h2>
      <p>Questions about this policy? Email us at [CONTACT EMAIL].</p>
    </ContentPage>
  );
}

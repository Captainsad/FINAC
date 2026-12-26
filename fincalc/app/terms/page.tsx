import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms governing your use of FinCalc.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <ContentPage title="Terms of Use" updated="[DATE]">
      <p>
        By accessing [SITE NAME] you agree to these Terms of Use. If you do not
        agree, please do not use the site.
      </p>
      <h2>Use of the site</h2>
      <p>
        Our calculators and content are provided for general informational
        purposes. You may use them for personal, non-commercial purposes. You
        agree not to misuse the site, attempt to disrupt it, or scrape it at
        scale.
      </p>
      <h2>No warranty</h2>
      <p>
        The site is provided &ldquo;as is&rdquo; without warranties of any kind.
        We do not guarantee that calculations are error-free or suitable for any
        particular purpose. See our Disclaimer for details.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, [SITE NAME] is not liable for any
        loss arising from your use of, or reliance on, the site or its
        calculators.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The site&rsquo;s design, text and code are owned by [SITE NAME] unless
        otherwise stated and may not be copied without permission.
      </p>
      <h2>Changes</h2>
      <p>
        We may update these terms at any time. Continued use after changes means
        you accept the revised terms.
      </p>
      <h2>Contact</h2>
      <p>Questions? Email [CONTACT EMAIL].</p>
    </ContentPage>
  );
}

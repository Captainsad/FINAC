import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the FinCalc team.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <ContentPage title="Contact us">
      <p>
        We welcome questions, corrections and suggestions for new calculators.
      </p>
      <p>
        Email:{" "}
        <a href="mailto:[CONTACT EMAIL]" className="font-semibold">
          [CONTACT EMAIL]
        </a>
      </p>
      <p>
        We aim to reply within a few business days. For anything about your
        personal data, see our Privacy Policy.
      </p>
      <p className="text-sm text-slate-500">
        [Tip: a working contact method is required for AdSense approval. A simple
        mailto link or a form that reaches a real inbox is enough.]
      </p>
    </ContentPage>
  );
}

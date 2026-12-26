import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "About",
  description: "Who is behind FinCalc and why we build these calculators.",
  alternates: { canonical: "/about" },
};

// A real About page with named authorship signals E-E-A-T to Google and
// reassures ad-network reviewers that the site is a genuine publisher.
export default function About() {
  return (
    <ContentPage title="About FinCalc">
      <p>
        FinCalc builds free, accurate personal finance calculators for people in
        the US and UK. Our goal is simple: give you clear, honest numbers &mdash;
        with the working shown &mdash; so you can make money decisions with
        confidence and without handing over your email first.
      </p>
      <h2>Our approach</h2>
      <p>
        Every calculator uses transparent, industry-standard formulas and shows a
        full breakdown of the result. We explain the assumptions, link to related
        tools, and keep the pages fast and ad-light so they&rsquo;re pleasant to
        use.
      </p>
      <h2>Who builds this</h2>
      <p>
        [Add your name and a sentence or two of relevant background here. Real
        authorship &mdash; a named person with finance or product experience
        &mdash; strengthens trust with both readers and search engines.]
      </p>
      <h2>Get in touch</h2>
      <p>
        Spotted an error or want a calculator we don&rsquo;t have yet? We&rsquo;d
        love to hear from you &mdash; see our Contact page.
      </p>
    </ContentPage>
  );
}

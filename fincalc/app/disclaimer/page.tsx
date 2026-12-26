import type { Metadata } from "next";
import ContentPage from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Financial disclaimer for FinCalc calculators and content.",
  alternates: { canonical: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <ContentPage title="Disclaimer" updated="[DATE]">
      <p>
        <strong>
          The calculators and content on [SITE NAME] are for general information
          and illustration only and do not constitute financial, investment,
          tax, legal or other professional advice.
        </strong>
      </p>
      <p>
        Results are estimates based on the figures you enter and simplifying
        assumptions. They may not reflect lender fees, taxes, insurance, rate
        changes or your personal circumstances. Actual figures from a lender or
        adviser may differ.
      </p>
      <p>
        Before making any financial decision you should seek advice from a
        qualified, regulated professional who can consider your full situation.
        [SITE NAME] accepts no liability for decisions made in reliance on this
        site.
      </p>
      <p>
        We work to keep the calculators accurate but make no guarantee that they
        are free of errors or current with the latest rates or regulations.
      </p>
    </ContentPage>
  );
}

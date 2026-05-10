import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for BloxForge Toolkit, including estimates, templates, and independent Roblox creator resources."
};

export default function TermsPage() {
  return (
    <main className="shell">
      <Header />
      <section className="container legal-page">
        <p className="eyebrow">Terms of Use</p>
        <h1>Use the tools responsibly</h1>
        <p>Last updated: May 2, 2026</p>
        <h2>Independent resource</h2>
        <p>
          BloxForge Toolkit is an independent website and is not affiliated with
          Roblox Corporation. Roblox names and platform references are used only
          to describe creator workflows.
        </p>
        <h2>Estimates</h2>
        <p>
          Revenue calculators and planning outputs are estimates. Actual Roblox
          performance, engagement, Robux earnings, DevEx eligibility, and payout
          results depend on platform rules, audience behavior, and your own
          implementation.
        </p>
        <h2>Templates</h2>
        <p>
          Script snippets and design templates are starting points. Test every
          implementation inside your own Roblox Studio project before publishing.
        </p>
        <h2>Acceptable use</h2>
        <p>
          Do not use this site to create cheats, exploits, malware, phishing
          pages, copyright infringement, or systems that evade Roblox policies.
        </p>
      </section>
      <Footer />
    </main>
  );
}

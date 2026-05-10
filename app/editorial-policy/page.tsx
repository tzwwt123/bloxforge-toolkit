import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description:
    "How BloxForge Toolkit researches, reviews, updates, and labels Roblox creator tools and templates."
};

export default function EditorialPolicyPage() {
  return (
    <main className="shell">
      <Header />
      <section className="container legal-page">
        <p className="eyebrow">Editorial Policy</p>
        <h1>How we keep tools useful</h1>
        <p>
          Our editorial goal is simple: each page should help a Roblox creator
          make one clearer production decision.
        </p>
        <h2>Review standards</h2>
        <ul>
          <li>Calculator assumptions are shown near the tool or in the copy.</li>
          <li>Templates avoid exploit, cheat, phishing, and account-abuse use cases.</li>
          <li>Script examples are kept short so creators can inspect the logic.</li>
          <li>Platform claims are revised when Roblox policies or creator tools change.</li>
        </ul>
        <h2>Use of automation</h2>
        <p>
          We may use automation to draft examples, organize templates, or test
          page structure, but published pages are shaped around practical creator
          workflows and reviewed for accuracy, safety, and clarity.
        </p>
        <h2>Corrections</h2>
        <p>
          Send corrections to hello@bloxforge-toolkit.com with the page URL and
          the specific issue. We prioritize fixes that affect safety, platform
          compliance, calculations, or implementation details.
        </p>
      </section>
      <Footer />
    </main>
  );
}

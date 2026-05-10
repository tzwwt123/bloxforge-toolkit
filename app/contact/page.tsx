import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact BloxForge Toolkit for corrections, tool feedback, partnerships, or Roblox creator resource questions."
};

export default function ContactPage() {
  return (
    <main className="shell">
      <Header />
      <section className="container legal-page">
        <p className="eyebrow">Contact</p>
        <h1>Send feedback or corrections</h1>
        <p>
          We use creator feedback to improve calculators, templates, examples,
          and explanations. For corrections, include the page URL and a short
          note describing what should change.
        </p>
        <h2>Email</h2>
        <p>hello@bloxforge-toolkit.com</p>
        <h2>Useful requests</h2>
        <ul>
          <li>Calculator assumption corrections.</li>
          <li>Lua template issues or safer implementation notes.</li>
          <li>Requests for new Roblox genre templates.</li>
          <li>Partnership and sponsorship questions.</li>
        </ul>
      </section>
      <Footer />
    </main>
  );
}

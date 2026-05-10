import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how BloxForge Toolkit builds independent planning tools and templates for Roblox creators."
};

export default function AboutPage() {
  return (
    <main className="shell">
      <Header />
      <section className="container legal-page">
        <p className="eyebrow">About the studio</p>
        <h1>Practical tools for Roblox creators</h1>
        <p>
          BloxForge Toolkit is an independent workspace for creators who need
          clear planning tools before they open Roblox Studio. We focus on
          revenue estimates, game loops, launch planning, and small Lua
          templates that help teams make better production decisions.
        </p>
        <p>
          Our pages are written around creator workflows rather than broad
          gaming news. A good BloxForge page should help a creator decide what
          to build, which metric to watch, or how to start a common mechanic.
        </p>
        <h2>What we publish</h2>
        <ul>
          <li>Calculators with visible assumptions and planning ranges.</li>
          <li>Game design templates for common Roblox genres.</li>
          <li>Lua snippets that are short enough to understand and adapt.</li>
          <li>Creator notes about retention, monetization, updates, and testing.</li>
        </ul>
        <h2>Independence</h2>
        <p>
          BloxForge Toolkit is not affiliated with Roblox Corporation. We do not
          present our tools as official guidance, and we avoid content related
          to cheats, exploits, account abuse, or platform policy evasion.
        </p>
      </section>
      <Footer />
    </main>
  );
}

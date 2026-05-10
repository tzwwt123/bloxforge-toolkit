import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for BloxForge Toolkit, including analytics, advertising, cookies, and contact information."
};

export default function PrivacyPage() {
  return (
    <main className="shell">
      <Header />
      <section className="container legal-page">
        <p className="eyebrow">Privacy Policy</p>
        <h1>How we handle data</h1>
        <p>Last updated: May 2, 2026</p>
        <p>
          BloxForge Toolkit collects only the information needed to operate and
          improve the site. We do not ask for Roblox account passwords, personal
          Roblox credentials, or private account access.
        </p>
        <h2>Information you provide</h2>
        <p>
          If you contact us, submit feedback, or later create an account, we may
          process the information you choose to provide, such as your email
          address, message content, saved tool inputs, and project notes.
        </p>
        <h2>Analytics and logs</h2>
        <p>
          We may use privacy-conscious analytics and server logs to understand
          page performance, feature usage, errors, referring pages, approximate
          region, browser type, and device type.
        </p>
        <h2>Advertising and cookies</h2>
        <p>
          If Google AdSense is enabled, Google and its partners may use cookies,
          web beacons, IP addresses, or similar identifiers to serve and measure
          ads. You can learn how Google uses data on partner sites at
          https://policies.google.com/technologies/partner-sites.
        </p>
        <h2>Children</h2>
        <p>
          This site is written for Roblox creators and studio teams. It is not
          directed at children under 13, and we do not knowingly collect
          personal information from children under 13.
        </p>
        <h2>Contact</h2>
        <p>
          For privacy questions or deletion requests, contact
          hello@bloxforge-toolkit.com.
        </p>
      </section>
      <Footer />
    </main>
  );
}

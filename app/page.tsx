import { AdSlot } from "./components/AdSlot";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { IdeaGenerator } from "./components/IdeaGenerator";
import { RevenueCalculator } from "./components/RevenueCalculator";
import { ScriptTemplates } from "./components/ScriptTemplates";

const tools = [
  {
    title: "Revenue Calculator",
    copy: "Estimate Robux, DevEx value, and the DAU needed to hit a monthly target.",
    href: "#calculator",
    meta: "4 inputs",
    tags: ["DevEx", "Robux", "Planning"]
  },
  {
    title: "Game Idea Generator",
    copy: "Shape a theme into a Roblox-ready loop, progression plan, and launch update.",
    href: "#ideas",
    meta: "5 genres",
    tags: ["GDD", "Loops", "Updates"]
  },
  {
    title: "Lua Script Templates",
    copy: "Start from practical snippets for rewards, checkpoints, game passes, and more.",
    href: "#templates",
    meta: "3 starters",
    tags: ["Lua", "Studio", "Systems"]
  }
];

export default function Home() {
  return (
    <main className="shell">
      <Header />
      <div className="container">
        <AdSlot label="Leaderboard ad" slot="0000000001" className="ad-top" />
      </div>

      <section className="container hero">
        <div>
          <p className="eyebrow">Independent tools for Roblox creators</p>
          <h1>Plan, model, and ship better Roblox games.</h1>
          <p className="hero-copy">
            BloxForge Toolkit turns early creator decisions into useful numbers,
            production notes, and small Roblox Studio starting points.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#calculator">
              Open calculator
            </a>
            <a className="btn" href="#templates">
              Browse scripts
            </a>
          </div>
          <div className="hero-proof" aria-label="Site highlights">
            <span>Transparent assumptions</span>
            <span>No exploit content</span>
            <span>Built for creator workflows</span>
          </div>
        </div>

        <div className="workspace-visual" aria-label="Creator dashboard preview">
          <div className="visual-toolbar">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span className="toolbar-title">Launch model</span>
          </div>
          <div className="visual-body">
            <div className="visual-heading">
              <span>Space Mining Simulator</span>
              <b>Pre-launch plan</b>
            </div>
            <div className="metric-strip">
              <div className="metric">
                <b>18%</b>
                <span>D1 lift target</span>
              </div>
              <div className="metric">
                <b>3m</b>
                <span>first upgrade</span>
              </div>
              <div className="metric">
                <b>4.2k</b>
                <span>DAU model</span>
              </div>
            </div>
            <div className="chart" aria-hidden="true">
              {Array.from({ length: 8 }, (_, index) => (
                <span className={`bar bar-${index + 1}`} key={index} />
              ))}
            </div>
            <div className="task-list" aria-label="Launch checklist preview">
              <span>Core loop validated</span>
              <span>First upgrade under 45s</span>
              <span>Week-one update scoped</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container section" id="tools">
        <div className="section-head">
          <h2>Creator tools that answer real production questions</h2>
          <p>
            Every page is designed around a decision Roblox creators actually
            make: what to build, how to price it, what to update, and which
            mechanic to implement next.
          </p>
        </div>
        <div className="tool-grid">
          {tools.map((tool) => (
            <a className="card tool-card" href={tool.href} key={tool.title}>
              <div className="tool-card-top">
                <h3>{tool.title}</h3>
                <span>{tool.meta}</span>
              </div>
              <p>{tool.copy}</p>
              <div className="tag-row">
                {tool.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="container section content-layout">
        <div>
          <RevenueCalculator />
          <AdSlot label="In-content ad" slot="0000000002" className="ad-inline" />
          <IdeaGenerator />
          <AdSlot label="In-content ad" slot="0000000003" className="ad-inline" />
          <ScriptTemplates />
        </div>
        <div>
          <AdSlot label="Sidebar ad" slot="0000000004" className="ad-sidebar" />
          <div className="panel side-note" id="method">
            <h2>Method</h2>
            <p className="muted">
              We model creator decisions with transparent assumptions, then turn
              them into templates creators can adjust. Estimates are planning
              tools, not earnings claims.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

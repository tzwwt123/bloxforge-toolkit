"use client";

import { useMemo, useState } from "react";

const loops = {
  Simulator: "tap, collect, upgrade, unlock a new zone, then rebirth for a permanent multiplier",
  Tycoon: "claim a plot, build income stations, automate production, then defend or trade for boosts",
  Obby: "clear short stages, earn checkpoint rewards, unlock trails, and race friends on timed routes",
  Horror: "explore a compact map, solve item puzzles, avoid one threat, and escape with team bonuses",
  RPG: "complete quests, defeat mobs, craft gear, enter dungeons, and return for daily boss rewards"
};

const monetization = {
  Light: "cosmetic trails, private servers, and convenience boosts",
  Balanced: "starter packs, limited pets, double currency, and VIP quality-of-life perks",
  Aggressive: "battle pass, premium pets, timed bundles, extra inventory, and skip progression offers"
};

export function IdeaGenerator() {
  const [genre, setGenre] = useState<keyof typeof loops>("Simulator");
  const [theme, setTheme] = useState("space mining");
  const [monetizationLevel, setMonetizationLevel] =
    useState<keyof typeof monetization>("Balanced");

  const idea = useMemo(() => {
    const title = `${theme
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")} ${genre}`;

    return {
      title,
      loop: loops[genre],
      firstSession:
        "The first session should deliver one upgrade within 45 seconds and one visible new area within 3 minutes.",
      monetization: monetization[monetizationLevel],
      update:
        "Week one update: add one zone, one limited reward, two quests, and a small leaderboard event."
    };
  }, [genre, monetizationLevel, theme]);

  return (
    <div className="panel tool-panel" id="ideas">
      <div className="section-head">
        <div>
          <span className="panel-kicker">Concept to launch notes</span>
          <h2>Game Idea Generator</h2>
          <p>
            Turn a rough theme into a practical Roblox game plan with a clear
            loop, first-session target, monetization angle, and launch update.
          </p>
        </div>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="genre">Game type</label>
          <select
            id="genre"
            value={genre}
            onChange={(event) => setGenre(event.target.value as keyof typeof loops)}
          >
            {Object.keys(loops).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <small>Pick the closest retention pattern, not just the theme.</small>
        </div>
        <div className="field">
          <label htmlFor="theme">Theme</label>
          <input
            id="theme"
            value={theme}
            onChange={(event) => setTheme(event.target.value)}
          />
          <small>Concrete themes produce more usable launch plans.</small>
        </div>
        <div className="field">
          <label htmlFor="monetization">Monetization style</label>
          <select
            id="monetization"
            value={monetizationLevel}
            onChange={(event) =>
              setMonetizationLevel(event.target.value as keyof typeof monetization)
            }
          >
            {Object.keys(monetization).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <small>Match the pressure level to your target audience.</small>
        </div>
      </div>

      <div className="idea-output">
        <h3>{idea.title}</h3>
        <div className="idea-grid">
          <p>
            <b>Core loop</b>
            {idea.loop}.
          </p>
          <p>
            <b>First session</b>
            {idea.firstSession}
          </p>
          <p>
            <b>Monetization</b>
            {idea.monetization}.
          </p>
          <p>
            <b>Launch update</b>
            {idea.update}
          </p>
        </div>
      </div>
    </div>
  );
}

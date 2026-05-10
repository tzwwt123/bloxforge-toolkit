const templates = [
  {
    title: "Daily Reward Streak",
    use: "Use this pattern when players should return every day for a currency or item reward.",
    code: `local rewardAmount = 250
local streakBonus = 1.15

local function calculateReward(streak)
  return math.floor(rewardAmount * (streakBonus ^ math.min(streak, 7)))
end`
  },
  {
    title: "Checkpoint Save",
    use: "A compact model for obby checkpoints before wiring it into DataStore persistence.",
    code: `local checkpoint = script.Parent

checkpoint.Touched:Connect(function(hit)
  local player = game.Players:GetPlayerFromCharacter(hit.Parent)
  if player then
    player:SetAttribute("Checkpoint", checkpoint.Name)
  end
end)`
  },
  {
    title: "Game Pass Gate",
    use: "Useful for VIP rooms, double rewards, or cosmetic-only premium areas.",
    code: `local MarketplaceService = game:GetService("MarketplaceService")
local passId = 123456

local function ownsPass(player)
  return MarketplaceService:UserOwnsGamePassAsync(player.UserId, passId)
end`
  }
];

export function ScriptTemplates() {
  return (
    <div className="panel tool-panel" id="templates">
      <div className="section-head">
        <div>
          <span className="panel-kicker">Studio starter snippets</span>
          <h2>Script Templates</h2>
          <p>
            Short Lua starting points for common Roblox mechanics. Each template
            is intentionally small so creators can adapt it safely.
          </p>
        </div>
      </div>
      <div className="template-list">
        {templates.map((template) => (
          <article className="card template" key={template.title}>
            <div className="template-head">
              <h3>{template.title}</h3>
              <span>Lua</span>
            </div>
            <p className="muted">{template.use}</p>
            <pre className="code">
              <code>{template.code}</code>
            </pre>
          </article>
        ))}
      </div>
    </div>
  );
}

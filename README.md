# BloxForge Toolkit

Independent Roblox creator tools for planning game ideas, estimating creator revenue, and starting common Lua mechanics.

## Development

```bash
npm install
npm run dev
```

## Advertising

The first build reserves Google AdSense placements with the `AdSlot` component:

- leaderboard slot near the top of the page
- in-content slots between major tools
- sticky desktop sidebar slot

In production without `NEXT_PUBLIC_ADSENSE_CLIENT`, ad placeholders are hidden so the site does not look unfinished during AdSense review.

Set `NEXT_PUBLIC_ADSENSE_CLIENT` to the approved publisher id, then replace the temporary slot ids in `app/page.tsx` after Google creates the units.

## AdSense review checklist

- Keep About, Contact, Privacy, Terms, and Editorial Policy linked from the footer.
- Do not enable empty ad boxes on the production domain before approval.
- Publish enough original Roblox creator content before applying.
- Avoid copied Roblox assets, exploit scripts, account-abuse topics, and misleading official-brand language.
- Add a valid `ads.txt` entry after AdSense provides the publisher id.

/*
 * Site configuration — edit ONLY this file to fill in the project details.
 * Values wrapped in [square brackets] are placeholders and show as-is on the site.
 */
window.SITE_CONFIG = {
  // Mascot image used everywhere on the site (nav, hero, sections, footer).
  // To swap in your own image (e.g. a penguin image you provide), put the file in
  // assets/ and change this one path, e.g. "assets/my-mascot.png". Transparent PNG/SVG/WebP works best.
  mascotImage: "assets/pengu-mascot.png",
  // Optional separate small logo for the nav bar and browser tab icon. Empty = use mascotImage.
  logoImage: "",

  coinName: "Pengu",
  ticker: "$PENGU",          // include the $ if you want it shown
  chain: "Ethereum",             // e.g. "Solana"
  contractAddress: "0xE53A9fD34fFa1E2e67959353d21596DB9736a37c",
  buyUrl: "",                   // link to DEX / exchange; empty = scrolls to "How to buy"
  xUrl: "https://x.com/pudgypenguins",   // https://x.com/...
  telegramUrl: "",              // https://t.me/...

  // Stats: leave null to show "TBA". If you put sample/demo numbers, keep statsAreSample = true
  // so the site labels them as sample data.
  statsAreSample: false,
  influence: {
    xFollowers: null,
    communityMembers: null,
    memeViews: null
  },
  token: {
    holders: null,
    burned: null,
    burnedPct: null,
    totalSupply: 1000000000,
    holderTrend: null           // e.g. [120, 200, 340, ...] once real data exists
  },

  // Tokenomics: placeholders. Replace labels and percentages when decided.
  tokenomics: [
    { label: "Community & Airdrop", pct: null },
    { label: "Liquidity", pct: null },
    { label: "Ecosystem & Marketing", pct: null },
    { label: "Team (locked)", pct: null }
  ],

  airdrop: {
    status: "Coming soon",
    snapshotDate: "[SNAPSHOT DATE]",
    eligibility: "Holders of Pudgy Penguins（胖企鹅）, Lil Pudgys（小企鹅） and 新企鹅"
  }
};

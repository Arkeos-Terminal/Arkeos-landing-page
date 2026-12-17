import { site } from "@/lib/site";

export const aboutLead =
  "Arkeos Gaming lets you play, bet and battle with real graded Pokémon cards and win real grails and USDC. Don't let your slabs sit in your wallet. Put them to use. Play Pokémon Blackjack, Slab Battles and more. Predict your pull by calling the type or the grade. It's time your pulls play.\n\nFully transparent by design: every machine and game shows its odds. Verifiable on-chain, and every result is provably fair.\n\nStack rewards with 1.5% cashback on every rip, weekly and monthly bonuses, quests, raffles. Increase your VIP level for bigger and better rewards.";

export const features = [
  {
    title: "Pokéballs.",
    body: "Open digital Pokéballs. Pull real graded cards up to 50x the Pokéball price. Swap it, keep it or use it to play our games.\nChoose from 5 Pokéballs: $25 Nova, $50 Radiant, $100 Inferno, $250 Luxe, or $500 Royal.",
  },
  {
    title: "Game Room.",
    body: "Put your slabs in play, not your crypto. Pokémon Blackjack: draw slabs, add up HP, closest to 400 without busting wins. Slab Battles: your slab vs the house — type weakness or a battle stat decides. Win USDC and keep your slab. Or bet on your rip: call the type or the grade of your next pull, priced from real odds.",
  },
  {
    title: "Cashback.",
    body: "1.5% of every rip comes back to you. It builds as you rip. Collect it weekly.",
  },
  {
    title: "Rip Meter.",
    body: "Hit a rip count, get a free Pokéball. Every rip counts, good or bad.",
  },
  {
    title: "Streak.",
    body: "Rip daily, earn a raffle entry. A bad pull still keeps your streak.",
  },
  {
    title: "Weekly bonus.",
    body: "A pool from the week's fees, split by volume. Paid every Monday.",
  },
  {
    title: "Monthly bonus.",
    body: "A bigger pool, with a floor so one whale can't take it all.",
  },
  {
    title: "Monthly raffle.",
    body: "Earn tickets from quests and streaks. Win the month's Grail, a real card. You can buy extra tickets.",
  },
  {
    title: "Tiers.",
    body: "Rips, quests, and games earn XP. Five tiers, unlock exclusive rewards at each.\nAmethyst: cashback, meter, streak raffle\nSapphire: monthly bonus\nRuby: fatter cashback\nEmerald: weekly bonus\nDiamond: bonus raffle entries and surprise rewards",
  },
  {
    title: "No deposit.",
    body: "Rip directly from your wallet. Connect Phantom or Solflare, or sign in with Google.",
  },
  {
    title: "Quests.",
    body: "Daily: complete tasks, earn raffle tickets. Resets at midnight. Monthly: a bigger goal, earn big XP.",
  },
] as const;

export type LegalBlock = {
  heading: string;
  updated?: string;
  intro?: string;
  sections: { title: string; body: string[] }[];
};

export const riskDisclaimer: LegalBlock = {
  heading: "Risk Disclaimer — Gacha & Trading Card Mechanics",
  updated: site.lastUpdated,
  sections: [
    {
      title: "1. What Arkeos Gaming Is",
      body: [
        `Arkeos Gaming ("Arkeos," "we," "us") is a collectibles gaming app for tokenized trading cards on Solana. Pokéballs opened on Arkeos are provided by Collector Crypt, which performs the rip; Arkeos provides the interface and the games, quests, and rewards around it. Game Room games, quests, and rewards are Arkeos features. Game payouts are paid in USDC from an Arkeos wallet. Slabs you put into Game Room games are held by Arkeos for the duration of the game and transfer to Arkeos if you lose. Outside of Game Room games, we do not custody your slabs, and we do not issue the Pokéballs.`,
      ],
    },
    {
      title: "2. Data Is Informational Only — Not a Guarantee",
      body: [
        `Expected value (EV), profit odds, rarity odds, and slab prices shown on Arkeos are figures at a point in time. They describe averages, not a promise for any single rip, call, or sale. A Pokéball can still return less than you paid. A Game Room call can miss, and a miss keeps the stake. In Game Room slab games, a loss means the slab you put in transfers to Arkeos. Past results are not indicative of future outcomes. We make reasonable efforts to keep figures current but do not warrant that any figure is complete, error-free, or live at the moment you act on it.`,
      ],
    },
    {
      title: "3. Gacha Mechanics Involve Randomness and Real Financial Risk",
      body: [
        "Opening a Pokéball is a randomized mechanic. You may receive a slab worth less than you paid. Game Room games are optional bets on the next rip, priced so the game has an edge. Game Room slab games let you put a slab you pulled in play against the house: win and you keep your slab and earn USDC; lose and the slab transfers to Arkeos. No feature of Arkeos, including EV, profit odds, quests, or rewards, removes that risk or guarantees a profit. Only spend — and only play — what you can afford to lose.",
      ],
    },
    {
      title: "4. Not Financial, Investment, or Legal Advice",
      body: [
        "Nothing on Arkeos constitutes financial, investment, tax, gambling, or legal advice. We do not recommend that you buy, sell, hold, or open any specific Pokéball, card, or asset. You should make your own independent decisions and consult a qualified professional where appropriate.",
      ],
    },
    {
      title: "5. Third-Party Platforms and Assets",
      body: [
        "We have no control over, and accept no responsibility for, the solvency, security, accuracy, uptime, or conduct of Collector Crypt or any other third-party platform you reach through Arkeos, including their buyback commitments, vaulting arrangements, or ability to fulfill redemptions. A dispute about a Pokéball, a slab, or a buyback is between you and that platform.",
      ],
    },
    {
      title: "6. Eligibility and Jurisdiction",
      body: [
        "You must meet the minimum legal age in your jurisdiction to use Arkeos and to participate in gacha, trading card, or collectible mechanics on any third-party platform. Gacha and loot-box-style mechanics are subject to varying, evolving regulation depending on your country or region. It is your responsibility to determine whether your use of Arkeos and any third-party platform is lawful where you live. Arkeos does not verify jurisdiction-specific legality on your behalf and may restrict access in regions where we determine such restriction is appropriate.",
      ],
    },
    {
      title: "7. Play Responsibly",
      body: [
        "If opening Pokéballs or gacha machines stops feeling fun, or starts to feel like something you can't stop, that's worth paying attention to. Set a budget before you start, and stop when you reach it — regardless of what the odds say.",
      ],
    },
  ],
};

export const termsOfService: LegalBlock = {
  heading: "Terms of Service",
  updated: site.lastUpdated,
  intro: `By accessing or using Arkeos Gaming ("Arkeos," "we," "us"), you agree to these Terms. If you don't agree, don't use Arkeos.`,
  sections: [
    {
      title: "1. What Arkeos Gaming Is",
      body: [
        "Arkeos Gaming is a collectibles gaming app for tokenized trading cards on Solana. Pokéballs are provided by Collector Crypt and opened through Arkeos. Game Room games, quests, and rewards are ours. We do not issue the Pokéballs. Slabs put into Game Room games are held by Arkeos during play and transfer to Arkeos on a loss; outside of Game Room games, we do not custody your slabs. See the Risk Disclaimer for how rips, Game Room games, and the figures on the site can lose you money.",
      ],
    },
    {
      title: "2. Eligibility",
      body: [
        "You must be of legal age in your jurisdiction to use Arkeos, and your use must comply with local law. We may restrict access in regions where we determine it's appropriate to do so.",
      ],
    },
    {
      title: "3. Access During Pre-Alpha",
      body: [
        "Access is currently limited and invite/waitlist-based. We may change, suspend, or revoke access at our discretion during this stage without notice, including to fix issues, manage load, or comply with legal requirements.",
      ],
    },
    {
      title: "4. Acceptable Use",
      body: [
        "Don't: scrape or abuse Arkeos beyond normal use, attempt to reverse-engineer our systems, interfere with Arkeos's operation, or use it for unlawful purposes. We may suspend or terminate access for violations.",
      ],
    },
    {
      title: "5. No Financial or Investment Advice",
      body: [
        "Nothing on Arkeos is financial, investment, tax, gambling, or legal advice. See our Risk Disclaimer for full detail. You are responsible for your own decisions on any third-party platform.",
      ],
    },
    {
      title: "6. Intellectual Property",
      body: [
        "Arkeos's design, code, and content are owned by Arkeos or our licensors. You may not copy, resell, or redistribute Arkeos or its data feeds without our written permission.",
      ],
    },
    {
      title: "7. Disclaimer of Warranties",
      body: [
        'Arkeos is provided "as is." We don\'t guarantee Arkeos, or the data it displays, will be accurate, uninterrupted, or error-free.',
      ],
    },
    {
      title: "8. Limitation of Liability",
      body: [
        "To the maximum extent permitted by law, Arkeos is not liable for indirect, incidental, or consequential damages arising from your use of Arkeos, including losses from decisions made on third-party platforms based on data shown here.",
      ],
    },
    {
      title: "9. Changes to These Terms",
      body: [
        "We may update these Terms as the product evolves. Continued use after an update means you accept the revised Terms.",
      ],
    },
    {
      title: "10. Contact",
      body: [`Questions about these Terms: ${site.supportEmail}`],
    },
  ],
};

export const privacyPolicy: LegalBlock = {
  heading: "Privacy Policy",
  updated: site.lastUpdated,
  sections: [
    {
      title: "1. What We Collect",
      body: [
        "Waitlist signup: your email address, via our waitlist provider (Loops.so).",
        "Wallet-based access (at full launch): your public wallet address, to authenticate access to Arkeos. We never ask for or store your private keys or seed phrase.",
        "Basic usage data: standard web logs and analytics (e.g. pages visited, device/browser type) collected through our hosting provider (Vercel) and any analytics tools we add.",
      ],
    },
    {
      title: "2. What We Don't Collect",
      body: [
        "We don't collect private keys or seed phrases, and we don't custody your funds. Slabs you put into Game Room games are held by Arkeos for the duration of the game and transfer to Arkeos if you lose; outside of Game Room games, we do not custody your slabs. We don't require KYC to join the waitlist.",
      ],
    },
    {
      title: "3. How We Use It",
      body: [
        "To send waitlist and product updates, manage access to Arkeos, understand how the product is used, and improve it. We don't sell your personal data.",
      ],
    },
    {
      title: "4. Third-Party Processors",
      body: [
        "We use third-party services to operate Arkeos, including Loops.so (waitlist/email) and Vercel (hosting). Each processes data under their own privacy terms in addition to this policy.",
      ],
    },
    {
      title: "5. Cookies & Analytics",
      body: [
        "We may use cookies or similar technology for basic site analytics. You can control cookies through your browser settings.",
      ],
    },
    {
      title: "6. Data Retention",
      body: [
        "We keep your data for as long as needed to provide Arkeos and for legitimate business purposes, or until you ask us to delete it.",
      ],
    },
    {
      title: "7. Your Rights",
      body: [
        `Depending on where you live, you may have the right to access, correct, or delete your personal data. Contact us to make a request.`,
      ],
    },
    {
      title: "8. Security",
      body: [
        "We take reasonable measures to protect your data, but no system is perfectly secure, and we can't guarantee absolute security.",
      ],
    },
    {
      title: "9. Changes to This Policy",
      body: [
        "We may update this policy as the product evolves. Material changes will be reflected by updating the date above.",
      ],
    },
    {
      title: "10. Contact",
      body: [
        `Questions about this policy, or to make a data request: ${site.supportEmail}`,
      ],
    },
  ],
};

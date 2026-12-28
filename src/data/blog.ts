export type BlogSection = {
  heading?: string;
  /** Plain text; links are written as [label](url). */
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  summary: string;
  label?: string;
  /** Set when a published post is corrected; `date` stays the original. */
  updated?: string;
  /** Shown above the text when a post no longer describes the present. */
  note?: string;
  sections: BlogSection[];
};

export const posts: BlogPost[] = [
  {
    slug: "syra-december-2026",
    title: "Syra in December 2026",
    date: "2026-12-28",
    displayDate: "Dec 28, 2026",
    label: "Year-end update",
    summary:
      "Syra's public numbers with their dates and sources, what other projects said about it, and how setup changed since September.",
    sections: [
      {
        paragraphs: [
          "This is where Syra AI stands at the end of 2026. Every number below has a date and a source. Some are Syra's own count and some come from other projects.",
        ],
      },
      {
        heading: "What Syra reports",
        paragraphs: [
          "On 20 December, [Syra published four numbers](https://x.com/syra_agent/status/2134672974532026560): 398 SOL in total volume, 3,044 LP agent accounts, 430 agent tools, and 124 services an agent can pay for per use. The volume includes our own agents.",
          "The 3,044 accounts are LP agents on Syra. They are separate from the 256 agents on [my agents page](/agents), which are the internal workforce behind my own projects.",
        ],
      },
      {
        heading: "What others published",
        paragraphs: [
          "On 24 August the [x402 Foundation featured Syra](https://x.com/x402/status/2091876046761349483). It described Syra as \u201can intelligence layer for @solana traders, not another bot throwing out random calls.\u201d The foundation is a Linux Foundation project.",
          "On 7 September [PayAI reported](https://www.linkedin.com/posts/payai-network_shoutout-to-syraagent-a-surging-payai-activity-7502738825941549056-vNJf) 30 days of Syra activity on its network: 33.8K transactions, $1.55K in settled volume, 82 buyers and 34 resources. PayAI worked that out to about $0.05 per call.",
          "On 25 November [Solana Hub](https://x.com/SolanaHub_/status/2125680932396867836) listed Syra under DeFAI & Trading in its map of Solana AI agent projects. On 28 December Syra was first in the [SAID Protocol directory](https://www.saidprotocol.com/agents) with a score of 97.0 out of 100. That ranking can change.",
        ],
      },
      {
        heading: "What changed since September",
        paragraphs: [
          "Setup no longer needs a package. You paste [one line](https://docs.syraa.fun/docs/build/agent-setup) into an agent that can send web requests, and it sets itself up for liquidity, trading, practice without real money, or paid research. AI apps that accept MCP links can [connect to a hosted address](https://docs.syraa.fun/docs/build/connect-ai) instead. The older npm packages are [no longer maintained](https://docs.syraa.fun/docs/build/mcp).",
          "The [changelog for November](https://docs.syraa.fun/docs/changelog) lists two new paid calls. LP Plan checks a Meteora pool and returns a range, a fee yield and a token safety result. Ticker Brief puts headlines, seven days of sentiment, events and the spot price in one answer.",
          "Of the five modules Syra lists, only [Spend is marked live](https://api.syraa.fun/pillars). Earn and Invest are in beta, Treasury is infrastructure, and Grow is still on the roadmap.",
        ],
      },
      {
        heading: "Before you try it",
        paragraphs: [
          "Trading and providing liquidity can lose money, up to all of it. Syra's own setup guide tells you to start small, and so do I.",
        ],
      },
    ],
  },
  {
    slug: "s3labs-build-grow-raise",
    title: "S3Labs is now Build, Grow, Raise",
    date: "2026-12-28",
    displayDate: "Dec 28, 2026",
    label: "S3Labs",
    summary:
      "What S3Labs does today for Indonesian Solana builders, who can apply, and what it does not promise.",
    sections: [
      {
        paragraphs: [
          "In April I described S3Labs as an AI-powered Web3 ecosystem. That is no longer what it is. S3Labs is a Web3 studio for Indonesian builders, with Solana as the main focus. Destriani Rahayu is founder and CEO, and I am founder and CTO.",
          "The work has [three parts](https://www.s3labs.xyz/): Build, Grow and Raise.",
        ],
      },
      {
        heading: "The three parts",
        paragraphs: [
          "Build is product development, workshops and hackathon support. Teams outside Web3 can still come to us for [websites, apps and training](https://www.s3labs.xyz/project).",
          "Grow is for teams that already have an MVP or a hackathon win. We help with go-to-market, distribution and the path to first revenue.",
          "Raise gets a project ready for global investors and grants. That means a pitch deck, traction data, a business model or tokenomics, and a matched list of grants and VCs to apply to.",
        ],
      },
      {
        heading: "What we do not promise",
        paragraphs: [
          "We do not promise funding, grants or investor introductions. S3Labs does not have an investor network today, and its site says so.",
          "I would rather say that before someone applies than after.",
        ],
      },
      {
        heading: "How to apply",
        paragraphs: [
          "You need an MVP on devnet or mainnet, or a product in progress with a solid team. The [application](https://www.s3labs.xyz/apply) takes five to ten minutes. We reply within seven working days, either to book a 30-minute call or to say it is not a fit right now. A decision takes two to four weeks from the day you apply.",
        ],
      },
    ],
  },
  {
    slug: "teaching-solana-in-semarang",
    title: "Teaching Solana in Semarang",
    date: "2026-12-28",
    displayDate: "Dec 28, 2026",
    label: "Community",
    summary:
      "A campus class in March, nine classes over one semester, and a three-day build station in November.",
    sections: [
      {
        paragraphs: [
          "Destriani Rahayu and I both graduated from Universitas Semarang in 2025. In 2026 we went back to teach there, and in November S3Labs hosted a hackathon build station in the same city.",
        ],
      },
      {
        heading: "March: a Saturday class",
        paragraphs: [
          "On 7 March the university hosted [Superteam Campus Weekend Class #4](https://lldikti6.id/2026/03/09/usm-gelar-superteam-campus-weekend-class-4-dorong-mahasiswa-ftik-mengenal-blockchain-dan-ekosistem-web3/). Destriani and I moderated. About 100 students came from USM, Polines and Udinus, and more than 300 joined online.",
          "The speakers came from Superteam Indonesia and Mancer Network. Steven Wijaya spoke about the psychology of business, Richard led hands-on Solana coding, and Rade covered vibecoding.",
        ],
      },
      {
        heading: "One semester: nine classes",
        paragraphs: [
          "Destriani and I also taught [nine practical classes on blockchain and security](https://www.linkedin.com/posts/s3labs_s3labs-solana-web3-activity-7473246670798114816-fK4s) at USM. We worked with Febrian Wahyu Christanto, who supervises the campus blockchain club, and more than 100 students took part.",
          "The rule was one student, one real project on Solana. Two projects stood out. Trezalink is a non-custodial payment tool. Certificate Tokenization puts certificates on a blockchain so they are harder to forge. The credit for both belongs to the students who built them.",
        ],
      },
      {
        heading: "November: three days of building",
        paragraphs: [
          "From 27 to 29 November, S3Labs and Syra hosted the Semarang build station of the Dev3pack Global Hackathon, a Solana hackathon for university students. I was also a mentor and judge for the hackathon.",
          "The [three days](https://www.s3labs.xyz/events/dev3pack-semarang) had a simple shape. Friday was for the briefing and forming teams. Saturday was for building, with mentor check-ins. Sunday was for demos and submissions. Every project had to run on Solana.",
          "We met at Moment Cafe, and [people came even in the rain](https://x.com/s3labs_/status/2127009881542758841). The [participant kit](https://www.s3labs.xyz/events/dev3pack-semarang/kit), with the setup checklist and commands, is still online for anyone who wants to start.",
        ],
      },
    ],
  },
  {
    slug: "warung-agent-startup-village",
    title: "Warung Agent at Startup Village",
    date: "2026-12-28",
    displayDate: "Dec 28, 2026",
    label: "Build notes",
    summary:
      "How a team of four built a shopping agent in Bogor and won the Consumer Apps track.",
    sections: [
      {
        paragraphs: [
          "Warung Agent is a shopping assistant you talk to. You say what you need for the day, and it helps you find it, buy it and have it delivered, all in one chat. A warung is the small neighbourhood shop found all over Indonesia.",
          "Four of us built it at [Startup Village Bogor](https://luma.com/343fnlag), which Superteam Indonesia ran from 27 March to 1 April 2026 for 60 selected builders.",
        ],
      },
      {
        heading: "The team",
        paragraphs: [
          "Teams for the Ideathon were [drawn at random](https://usm.ac.id/id/mahasiswa-ftik-usm-tembus-pengembang-blockchain-internasional-di-solana-startup-village-2026/). Mine was Satset Labs: [Zainab Aznur](https://nurulfikri.ac.id/mahasiswa-stt-terpadu-nurul-fikri-raih-juara-1-di-ajang-startup-village-2026-ideathon/) from STT Terpadu Nurul Fikri, Ranaufal Muha from Politeknik Negeri Padang, Maulana from UIN Syarif Hidayatullah Jakarta, and me from Universitas Semarang.",
        ],
      },
      {
        heading: "What we built",
        paragraphs: [
          "The [code is public](https://github.com/ikhwanhsn/warung_agent). It started from Syra's agent interface and API, cut down to Solana only. The first commit is from 29 March. On 31 March we added a Telegram bot, a cart for several items at once, and better product matching.",
          "It was a prototype. The shop catalogue was sample data, not a live store.",
        ],
      },
      {
        heading: "The result",
        paragraphs: [
          "Demo Day was on 31 March. Warung Agent took first place in the Consumer Apps track, with a $600 prize. Azmi Maulana F, also from Universitas Semarang, won the RWA track with Nusa Harvest.",
        ],
      },
    ],
  },
  {
    slug: "syra-ship-log-september-2026",
    title: "Syra ship log: September 2026",
    date: "2026-09-10",
    displayDate: "Sep 10, 2026",
    label: "Ship log",
    updated: "2026-12-28",
    summary:
      "An honest product update from Syra: Spend rails that settle, Earn desks that hardened, Trade chrome that got simpler, and surfaces I cut.",
    sections: [
      {
        paragraphs: [
          "Syra AI is still the same bet: machine money for agents on Solana. The last stretch was not a rebrand. It was shipping Spend that agents can pay for, Earn that can open and close without lying about state, and cutting desks that were diluting the rail.",
          "As of September 10, 2026, public metrics on api.syraa.fun show about 55k paid calls in the last seven days across roughly 117 paying wallets, with lifetime settled volume in the low five figures USD. Those numbers move daily. The point is proof of settlement, not a vanity chart.",
        ],
      },
      {
        heading: "What shipped",
        paragraphs: [
          "Spend stayed the live pillar: x402 pay-per-call APIs, MCP, and the typed SDK. Settlement accepts expanded across Solana, Base, BNB, Algorand, X Layer, and Dexter multi-chain offers, with facilitator failover. Circle Gateway work landed for Base; Arc is on the rails roadmap and is not claimed live until capabilities say so.",
          "Product chrome got tighter. Swap and Bridge folded into one Trade surface. Earn gained clearer position detail (DLMM range charts, closed timestamps, hold duration) and AyeLabs hardening around rotation, cooldowns, valuation, and on-chain close verification. Telegram buy alerts for $SYRA went live via Helius for community signal, not as the hero CTA.",
          "I also pruned. Retired desks and analyzers that were not the Spend north star came out. Harbor Robinhood LP was retired after earlier LP experiments. Pillar status is exposed so agents and humans see the same honesty: Spend live, Invest and Earn in beta, Treasury infra, Grow on the roadmap.",
        ],
      },
      {
        heading: "Why this update",
        paragraphs: [
          "Public notes should track what actually ships. If you are integrating, start with the [agent setup guide](https://docs.syraa.fun/docs/build/agent-setup) and make a paid call. For newer numbers, read [the December update](/blog/syra-december-2026). If you are watching the thesis, the ship is the rail, not another homepage pillar.",
          "Next proof is external demand on MCP and partners, not more feature theater. Cut desks. Keep the rail.",
        ],
      },
    ],
  },
  {
    slug: "x402-mcp-rails-agents-pay-on",
    title: "x402 and MCP: the rails agents actually pay on",
    date: "2026-09-07",
    displayDate: "Sep 7, 2026",
    label: "Technical",
    updated: "2026-12-28",
    summary:
      "How Syra Spend works in practice: 402 at the call site, several payment networks, one-line agent setup, and a hosted MCP link.",
    sections: [
      {
        paragraphs: [
          "Agents do not want an API key spreadsheet. They want a tool, a price, and a settle path. Syra Spend is built around that loop: the HTTP route returns 402 Payment Required until USDC settles, then the call completes.",
          "That is x402 as product constraint, not a buzzword. Discovery lives on the live API: /.well-known/x402, OpenAPI, and GET /x402/capabilities so clients can see which networks are actually on.",
        ],
      },
      {
        heading: "What the client has to do",
        paragraphs: [
          "A machine client reads the 402 accept offers, signs payment, retries with the payment proof, and continues. Humans can use the same surface through the marketplace or the agent chat approval gate when a wallet needs an explicit pay step.",
          "An agent that can send web requests [sets itself up from one line](https://docs.syraa.fun/docs/build/agent-setup). MCP is now a [hosted link](https://docs.syraa.fun/docs/build/connect-ai) that an AI app connects to and signs in, mainly to look at balances and positions and to trade. The npm packages this post first described are no longer maintained. Paid research needs a wallet that can sign USDC payments. Some endpoints, such as a token safety scan, are free.",
        ],
      },
      {
        heading: "Design rules I will not break",
        paragraphs: [
          "Price for machines. Fail loudly when settlement fails. Do not market unpaid 402 volume as GMV. Do not claim a network is live until capabilities say true. Keep facilitator failover boring and documented.",
          "If your agent can discover a tool, fund a wallet, and settle a micro-call without a human procurement cycle, the rail is working. Everything else in Syra should serve that loop or get cut.",
        ],
      },
    ],
  },
  {
    slug: "cut-desks-keep-the-rail",
    title: "Cut desks, keep the rail",
    date: "2026-09-03",
    displayDate: "Sep 3, 2026",
    label: "Operating",
    summary:
      "How I am operating Syra with one human capacity: prune experiments, publish honest pillar status, and route product work to Helix instead of theater.",
    sections: [
      {
        paragraphs: [
          "One human cannot run five pillars at full feature parity and still ship Spend that agents pay for. Capacity is the constraint. The operating rule is simple: keep the rail, cut the desks that do not prove demand.",
          "That is why recent work retired analyzers and LP experiments that were not the north star, and why GET /pillars exists. Agents should see the same status I claim in public: live, beta, infra, or roadmap — not five green checkmarks.",
        ],
      },
      {
        heading: "What stays human",
        paragraphs: [
          "Kill list judgment. Partnership taste. Whether a desk graduates or dies. Public narrative that does not invent metrics. Those stay with me.",
          "Product execution routes through Helix in the Syra repo. Personal growth and cash routing sit in Apex on the portfolio side. I do not rebuild product growth orgs inside the brand site. Relay exists so the founder OS points at the right workforce instead of improvising a second org chart.",
        ],
      },
      {
        heading: "What I measure",
        paragraphs: [
          "Paid calls and unique paying wallets from the live metrics API. Settlement health. External MCP demand, not self-calls counted as proof. Whether a ship reduces decision load or adds another surface I have to babysit.",
          "If a desk only grows when I personally babysit it, it is not agent-native. If Spend settles while I sleep and the kill list stays honest, the model is working.",
        ],
      },
    ],
  },
  {
    slug: "scale-with-agents-not-headcount",
    title: "Scale with agents, not headcount",
    date: "2026-08-09",
    displayDate: "Aug 9, 2026",
    label: "Thesis",
    updated: "2026-12-28",
    summary:
      "Why I run a company as one human with agents as the workforce, and how Syra AI and S3Labs fit that model.",
    sections: [
      {
        paragraphs: [
          "Most companies still scale by hiring. More people, more managers, more process. I take a different path: one human at the center, agents as the workforce. The goal is a multi-billion-dollar company without a traditional org chart.",
          "Headcount is optional. Agents are not. When a product can research, ship, earn, and execute, you do not need a floor of desks to grow. You need clear direction, strong systems, and software that compounds while you sleep.",
        ],
      },
      {
        heading: "What this looks like in practice",
        paragraphs: [
          "Syra AI is machine money for agents on Solana. An agent can pay for research per call over x402, trade, and provide liquidity within the limits its owner sets. That is the financial layer of an agent-native company.",
          "S3Labs is the Web3 studio I run with Destriani Rahayu, its CEO. It helps Indonesian Solana builders ship a product, reach first revenue, and get ready for global investors and grants.",
        ],
      },
      {
        heading: "Why agents beat headcount for this work",
        paragraphs: [
          "Agents do not wait for standup. They do not need layers of approval for every small task. You still own judgment, taste, and strategy. The agents own repetition, monitoring, research, and execution. That split is how one person stays in control while output scales.",
          "This is not about replacing every human role forever. It is about refusing to grow like a 2015 startup when the tools of 2026 can carry most of the load. If a workflow can be specified, instrumented, and paid for onchain, an agent can run it.",
        ],
      },
      {
        heading: "The thesis",
        paragraphs: [
          "Scale with agents, not headcount. Build products that are themselves the team. Direct them well. Keep the human count at one until the economics demand otherwise, and even then prefer leverage over layers.",
          "That is how I am building. If you are building agent-native products on Solana or Web3, you already know why this matters.",
        ],
      },
    ],
  },
  {
    slug: "machine-money-for-agents",
    title: "Machine money for agents",
    date: "2026-07-22",
    displayDate: "Jul 22, 2026",
    updated: "2026-12-28",
    summary:
      "What Syra AI is building for autonomous agents on Solana, and which parts are live today.",
    sections: [
      {
        paragraphs: [
          "Most AI agents can reason. Very few can operate economically. They generate text, call tools, and stop at the edge of money. That gap is the product opportunity.",
          "Syra AI exists to close it. Machine money means agents can earn, allocate treasury, invest, spend, and grow capital on Solana without a human approving every step.",
        ],
      },
      {
        heading: "What is live, and what is not",
        paragraphs: [
          "When I first wrote this, I presented Syra as five equal pillars. It is not there. As of 28 December 2026, [Syra lists](https://api.syraa.fun/pillars) Spend as live, Earn and Invest as beta, Treasury as infrastructure, and Grow as roadmap.",
          "Spend is the part to judge today: an agent pays in USDC for each call over x402, with no API key and no monthly plan.",
        ],
      },
      {
        heading: "Why this matters now",
        paragraphs: [
          "Agent usage is rising faster than billing systems built for humans. API keys and invoices do not fit machines that make thousands of micro-decisions a day. Settlement that is fast, programmable, and onchain does.",
          "If you are building agents that need to pay for data, execute trades, or manage treasury, machine money is not a feature. It is infrastructure.",
        ],
      },
    ],
  },
  {
    slug: "x402-and-paid-agent-apis",
    title: "x402 and paid agent APIs",
    date: "2026-06-18",
    displayDate: "Jun 18, 2026",
    updated: "2026-12-28",
    summary:
      "How pay-per-call crypto APIs change agent economics, and why x402 fits Solana-native products like Syra.",
    sections: [
      {
        paragraphs: [
          "For years, APIs were guarded by keys and monthly plans. That model assumes a human operator, a procurement cycle, and stable usage. Agents break all three assumptions.",
          "x402 flips the pattern. A service can require payment at the moment of use. The client settles, retries, and continues. No shared secret. No invoice chase.",
        ],
      },
      {
        heading: "What changes for builders",
        paragraphs: [
          "You can price intelligence per call. You can open endpoints to any agent with a funded wallet. You can measure real demand instead of guessing seat counts.",
          "On Solana, settlement is fast enough for this loop to feel native. That is why Syra charges for research this way: the price comes back with the request, and the agent pays for that one call.",
        ],
      },
      {
        heading: "Design principles I use",
        paragraphs: [
          "Keep payment non-custodial. Make failure modes explicit. Price for machines, not for dashboards. Document the happy path in minutes, not days.",
          "Paid APIs are not just monetization. They are coordination. When agents can discover and buy capability on demand, the network gets denser.",
        ],
      },
    ],
  },
  {
    slug: "why-solana-for-the-agent-economy",
    title: "Why Solana for the agent economy",
    date: "2026-05-12",
    displayDate: "May 12, 2026",
    updated: "2026-12-28",
    summary:
      "Latency, fees, and composability: the practical reasons I build agent financial infrastructure on Solana.",
    sections: [
      {
        paragraphs: [
          "Agents are high-frequency operators. They check state, call tools, and act again. A chain that makes every step expensive or slow will push builders back to centralized wallets and offchain ledgers.",
          "Solana fits the agent economy because it supports real-time settlement and composable DeFi at a cost profile that matches machine usage.",
        ],
      },
      {
        heading: "What I optimize for",
        paragraphs: [
          "Speed for closed-loop decisions. Low fees for micro-payments. Shared liquidity and routing for invest and spend flows. An ecosystem where agents can plug into existing markets instead of inventing parallel ones.",
          "That combination is why Syra is Solana-native, and why Solana is the main focus at S3Labs.",
        ],
      },
      {
        heading: "A practical view",
        paragraphs: [
          "Chain choice is not branding. It is product constraint. If your agent needs to settle USDC, buy outcomes, or rebalance treasury often, the infrastructure has to keep up.",
          "Build where the loop can close. For me, that is Solana.",
        ],
      },
    ],
  },
  {
    slug: "s3labs-and-the-builder-ecosystem",
    title: "S3Labs and the builder ecosystem",
    date: "2026-04-08",
    displayDate: "Apr 8, 2026",
    updated: "2026-12-28",
    note: "This post describes S3Labs as it was in April 2026. It has changed since. Read [S3Labs is now Build, Grow, Raise](/blog/s3labs-build-grow-raise) for what it does today.",
    summary:
      "How I described S3Labs in April 2026, before it became Build, Grow, Raise.",
    sections: [
      {
        paragraphs: [
          "Builders do not fail only on code. They fail on distribution, timing, and access to the right opportunities. S3Labs is my answer to that gap: an AI-powered Web3 ecosystem, not a single app.",
          "The goal is simple. Help people discover what to build, launch faster, and find ways to earn inside the ecosystem.",
        ],
      },
      {
        heading: "What the ecosystem holds",
        paragraphs: [
          "AI products and agents for research and execution. Opportunity surfaces for jobs, grants, hackathons, and campaigns. Community and tools that keep momentum after the first ship.",
          "As founder and CTO, I focus on the technical path from idea to revenue: architecture that can monetize, agent leverage that reduces headcount, and systems that survive after the launch week.",
        ],
      },
      {
        heading: "Why ecosystems beat isolated tools",
        paragraphs: [
          "A lone dashboard does not create a career or a company. A connected stack does. When products, agents, and opportunities share context, builders waste less time switching worlds.",
          "S3Labs is that connective tissue for Web3 with AI at the center.",
        ],
      },
    ],
  },
  {
    slug: "operating-as-one-human-with-agents",
    title: "Operating as one human with agents",
    date: "2026-03-04",
    displayDate: "Mar 4, 2026",
    summary:
      "Practical operating habits for a solo founder directing products that research, ship, earn, and execute.",
    sections: [
      {
        paragraphs: [
          "Running a company alone is not about doing every task. It is about owning the decisions that cannot be delegated to software yet, and encoding everything else into agents and systems.",
          "My week is built around direction, review, and shipping surfaces. Agents handle research loops, monitoring, drafts, and repetitive execution.",
        ],
      },
      {
        heading: "What stays human",
        paragraphs: [
          "Strategy. Product taste. Partnership judgment. Risk boundaries. Public narrative. Those are high-leverage and hard to automate cleanly.",
          "What does not stay human: status collection, first-pass research, routine integrations, and operational follow-through once a playbook exists.",
        ],
      },
      {
        heading: "What I measure",
        paragraphs: [
          "Output per week, not hours worked. Paid usage and retention, not vanity launches. System reliability, not how busy the calendar looks.",
          "If the company only grows when I personally type more, the model is wrong. If agents and products compound while I direct, the model is working.",
        ],
      },
    ],
  },
  {
    slug: "from-fintech-frontends-to-agent-infrastructure",
    title: "From fintech frontends to agent infrastructure",
    date: "2026-02-11",
    displayDate: "Feb 11, 2026",
    updated: "2026-12-28",
    summary:
      "How shipping DeFi and fintech interfaces led me to build Syra AI and operate through agents instead of teams.",
    sections: [
      {
        paragraphs: [
          "I started by building interfaces for money: DeFi apps and fintech product flows. That work taught me how fragile financial UX becomes when systems are slow, unclear, or dependent on manual ops.",
          "The next step was obvious. If interfaces can guide humans through complex finance, agents should eventually operate those flows directly.",
        ],
      },
      {
        heading: "What carried over",
        paragraphs: [
          "Obsession with clarity. Respect for settlement and failure states. Speed from 0 to 1. The habit of shipping products people can use the same day.",
          "What changed is the operator. The user is no longer only a person with a wallet. It can be an agent with a policy, a budget, and a job to finish.",
        ],
      },
      {
        heading: "Where I am now",
        paragraphs: [
          "Syra AI is the infrastructure bet. S3Labs is the studio where I help other Indonesian builders ship on Solana. The portfolio is the public record of that shift: from frontend craft to agent-native company building.",
          "Same domain: money and software. Different leverage: agents instead of headcount.",
        ],
      },
    ],
  },
];

export const updatedLabel = (updated: string) =>
  `Updated ${new Date(updated).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })}`;

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getAllPosts() {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

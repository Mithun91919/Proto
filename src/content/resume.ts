/**
 * The résumé, as data. One page, for senior UX roles. Product names are
 * generic because the Walmart work is confidential; every figure is one the
 * case studies already carry, with the same attribution.
 */

export type ResumeRole = {
  org: string;
  place: string;
  note?: string;
  /** One line on what the role covered, above the bullets. */
  scope?: string;
  titles: { title: string; dates: string }[];
  bullets: string[];
};

export const resume = {
  name: "Mithun Raju",
  headline: "Senior UX Designer",
  contact: [
    { label: "Bengaluru, India" },
    { label: "mithraj14@gmail.com", href: "mailto:mithraj14@gmail.com" },
    { label: "linkedin.com/in/mithunrajuk", href: "https://www.linkedin.com/in/mithunrajuk" },
    { label: "mithun-raju.vercel.app", href: "https://mithun-raju.vercel.app" },
  ],
  summary:
    "Senior UX designer with 11 years across consumer apps, commerce and enterprise. I lead design on platforms that replace several tools with one, from first idea to release, and I prototype in code with Cursor and Claude Code.",
  roles: [
    {
      org: "Walmart Global Tech",
      place: "Bengaluru",
      titles: [
        { title: "Senior UX Designer (promoted from UX Designer in 2022)", dates: "Aug 2020 – present (6 yrs)" },
      ],
      bullets: [
        "Enterprise portfolio platform (2023–2026), where Walmart’s product organisation plans what it funds and sees the work behind it. Sole designer. Ran three whiteboarding sessions with stakeholders, persuaded three product managers to plan one platform instead of fixing each tool, and designed a sprint ahead of three engineering teams. 6K+ monthly users, 800+ hours a week reclaimed (per the product managers) and about $100K a year saved in licence costs.",
        "AI builder platform (2026–present), Walmart’s internal platform where engineers, designers and product managers build with AI. Co-designed it with a staff designer, owning workspaces, the API workbench and tester, and AIPDLC, which turns raw information into PRDs, specs and Jira tickets. Moved the approach from button-led flows to conversation design, so builders are guided to a usable output.",
        "API lifecycle platform (2022–2025), where Walmart engineers find, design, test and govern APIs. Led its design direction and pushed to build one connected product instead of the three in the brief, so teams could leave Swagger, Postman and Confluence. 20K+ APIs onboarded, 10K+ monthly users and 60% less developer time spent defining API contracts.",
        "Dependency health platform (2025–2026), which shows teams which of the libraries their code depends on are out of date, and helps them upgrade. Reframed a requested monitoring dashboard into one that acts: it raises the pull request to start an upgrade and lets a manager assign the fix. Team migration cut from 3 days to about 2 hours, 40% fewer library issues in releases and an 80% increase in product health score.",
        "Also at Walmart. Argued against a quicker report form for the store associate support app and designed a fix-first flow instead: tickets closed in 1 day (from 3), 40% fewer raised. Tested navigation models with users for the supply chain platform (~985K monthly unique visitors), cutting time on the landing page by 62%. Led a study of how Walmart designers use AI (54 participants) that leadership used to decide what to build.",
      ],
    },
    {
      org: "bigbasket",
      place: "Bengaluru",
      titles: [{ title: "UX Designer", dates: "Aug 2018 – Aug 2020" }],
      bullets: [
        "bb daily. Designed the customer and delivery apps end to end, for a product in 10+ cities with 1.5M+ users and 120K daily deliveries on average.",
        "Ratings & Reviews. One feedback system across Android, iOS, web and mobile web. Set the team’s design guidelines and standards.",
      ],
    },
    {
      org: "Hike Messenger",
      place: "Bengaluru",
      titles: [{ title: "Product Designer", dates: "Aug 2017 – Jul 2018" }],
      bullets: [
        "Designed end-to-end movie ticket booking and job discovery apps on Hike Messenger, and a localisation process across 8 Indian languages, checked with 23+ participants.",
      ],
    },
    {
      org: "CREO (acquired by Hike Messenger)",
      place: "Bengaluru",
      titles: [{ title: "UI Designer", dates: "Jan 2016 – Aug 2017" }],
      bullets: [
        "Visual language for the Mark 1 smartphone across web, social, email and campaigns, with a new campaign for each monthly update over 12 months.",
      ],
    },
  ] as ResumeRole[],
  earlier: [
    { org: "Teewe.in", title: "Visual Designer", dates: "Sep – Dec 2015" },
    { org: "NexusNovus", title: "External Consultant", dates: "Aug – Dec 2015" },
  ],
  education: [
    { what: "Diploma in Graphic & Web Designing", where: "Zee Institute of Creative Arts", dates: "2014 – 2015" },
    { what: "Bachelor of Computer Applications", where: "St. Claret College, Bengaluru", dates: "2011 – 2014" },
  ],
  skills: [
    "Research and usability studies",
    "User flows, wireframes, prototypes",
    "Interaction design",
    "Design systems (Walmart Living Design)",
    "Tools: Figma, Cursor, Claude Code, VS Code",
    "AI-assisted prototyping and prompts",
  ],
  certifications: [
    "UX Research for Agile Teams",
    "Foundations of UX Design",
    "UX Foundations: Prototyping",
    "Interaction Design: Interface",
  ],
  languages: "English and Hindi (professional); Kannada and Telugu (limited working); Tamil (elementary).",
};

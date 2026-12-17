/**
 * EMERGE'27 — CIRCULAR ECONOMY FOR CREATIVITY
 * Central Event Configuration & Source of Truth
 * 
 * Organizers: E-Cell BVRIT (Entrepreneurship Cell) & B V Raju Institute of Technology
 */

export interface CreativeCycleStage {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  impactMetric: string;
  iconName: string;
  accentColor: "cyan" | "orange";
}

export interface EventTrack {
  id: string;
  title: string;
  subtitle: string;
  statusTag: string;
  description: string;
  eligibility: string;
  teamSize: string;
  deliverables: string;
  isDraft: boolean;
  registrationStatus: "Open" | "Coming Soon" | "Invite Only";
}

export interface ScheduleItem {
  id: string;
  timeSlot: string;
  dayLabel: string;
  title: string;
  track: string;
  location: string;
  description: string;
  isTentative: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "Theme & Format" | "Teams & Tracks" | "Judging & Awards" | "Speakers & Schedule" | "Registration & Fees" | string;
  highlight?: string;
  isDraft: boolean;
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  topic: string;
  bio: string;
  image: string;
  tier: "Keynote" | "Founder" | "Investor" | "Creator";
  dayLabel?: string;
  timeSlot?: string;
  sessionObjective?: string;
  takeaways?: string[];
  connectsTo?: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface Sponsor {
  id: string;
  name: string;
  tier: "Title Sponsor" | "Powered By" | "Innovation Partner" | "Associate Sponsor" | "Ecosystem Partner";
  category: string;
  logoText: string;
  subtext: string;
  website?: string;
}

export interface EventFlowStage {
  id: string;
  phase: string;
  timeSlot: string;
  day: "Day 01" | "Day 02";
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: string;
}

export interface EmergeConfig {
  event: {
    name: string;
    theme: string;
    themeSubtitle: string;
    tagline: string;
    organizer: string;
    organizerShort: string;
    institution: string;
    dates: string;
    venue: string;
    venueAddress: string;
    officialThemeDescription: string;
    storytellingSequence: string[];
    registrationLink: string;
    isRegistrationLive: boolean;
  };
  branding: {
    logos: {
      emerge: string;
      ecell: string;
      bvrit: string;
      cinematic3D: string;
    };
    colors: {
      midnight: string;
      deepNavy: string;
      electricCyan: string;
      vibrantOrange: string;
      warmWhite: string;
    };
  };
  creativeCycle: CreativeCycleStage[];
  tracks: EventTrack[];
  schedule: ScheduleItem[];
  prizes: {
    isRevealed: boolean;
    announcementNote: string;
    categoriesPending: string[];
  };
  organizers: {
    ecell: {
      name: string;
      tagline: string;
      description: string;
      website: string;
    };
    bvrit: {
      name: string;
      tagline: string;
      description: string;
      website: string;
    };
  };
  speakers: Speaker[];
  sponsors: Sponsor[];
  eventFlow: EventFlowStage[];
  faqs: FAQItem[];
  socials: {
    instagram: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
}

export const emergeConfig: EmergeConfig = {
  event: {
    name: "EMERGE'27",
    theme: "Circular Economy for Creativity",
    themeSubtitle: "Create something. Discover what else it can become. Build a system that keeps creating value.",
    tagline: "Can one creative idea keep generating value after its first use?",
    organizer: "Entrepreneurship Cell (E-Cell), B V Raju Institute of Technology",
    organizerShort: "E-Cell BVRIT",
    institution: "B V Raju Institute of Technology (BVRIT) — Vishnu Universal Learning",
    dates: "21–22 January 2027 • Day 1: 10:00 AM–3:40 PM | Day 2: 10:00 AM–3:00 PM",
    venue: "B V Raju Institute of Technology (BVRIT)",
    venueAddress: "Vishnupur, Narsapur, Medak District, Telangana — 502313",
    officialThemeDescription: `EMERGE'27 (21–22 January 2027) is designed as an immersive, two-day experience exploring the Circular Economy for Creativity. Operating as a single-track summit with individual registration (₹99), participants create an original asset, exchange skills and ideas, transform their work into new formats, and develop a sustainable value model presented at a Living Marketplace.`,
    storytellingSequence: [
      "CREATE",
      "EXCHANGE",
      "REINVENT",
      "MONETISE",
      "CIRCULATE"
    ],
    registrationLink: "#registration",
    isRegistrationLive: true,
  },
  branding: {
    logos: {
      emerge: "/images/emerge/emerge-logo.jpg",
      ecell: "/images/emerge/ecell-brand-logo.png",
      bvrit: "/images/emerge/bvrit-logo.png",
      cinematic3D: "/images/emerge/emerge-circular-economy-3d.jpg",
    },
    colors: {
      midnight: "#03142B",
      deepNavy: "#061D3C",
      electricCyan: "#19C9E8",
      vibrantOrange: "#FF8A1F",
      warmWhite: "#F7F9FC",
    },
  },
  creativeCycle: [
    {
      id: "create",
      stepNumber: "01",
      title: "CREATE",
      subtitle: "The Original Asset",
      description: "Develop an original creative asset. Produce content, a design, a service concept, a product mock-up or another demonstrable output from your Creative Asset Card.",
      impactMetric: "Demonstrable Output",
      iconName: "Lightbulb",
      accentColor: "cyan",
    },
    {
      id: "exchange",
      stepNumber: "02",
      title: "EXCHANGE",
      subtitle: "The Creative Commons",
      description: "Let ideas and skills move between studios. Trade feedback, collaborate, contribute skills, or remix an asset with permission to create compounding value.",
      impactMetric: "Collaborative Leverage",
      iconName: "Users",
      accentColor: "orange",
    },
    {
      id: "reinvent",
      stepNumber: "03",
      title: "REINVENT",
      subtitle: "The Transformation",
      description: "Extend the life of the original output. Turn it into a new format, product, service, or experience tailored for a different audience or use case.",
      impactMetric: "Format Multiplier",
      iconName: "Layers",
      accentColor: "cyan",
    },
    {
      id: "monetise",
      stepNumber: "04",
      title: "MONETISE",
      subtitle: "The Value Engine",
      description: "Identify a sustainable value model. Define beneficiaries, potential paying customers, revenue or exchange mechanisms, distribution channels, and partners.",
      impactMetric: "Economic Sustainability",
      iconName: "TrendingUp",
      accentColor: "orange",
    },
    {
      id: "circulate",
      stepNumber: "05",
      title: "CIRCULATE",
      subtitle: "The Perpetual Flywheel",
      description: "Show how value continues to move. Map the next use, partnership, audience community, or resource loop—closing the loop so creativity keeps compounding.",
      impactMetric: "Compounding Flywheel",
      iconName: "RotateCcw",
      accentColor: "cyan",
    },
  ],
  tracks: [
    {
      id: "circular-economy-for-creativity",
      title: "Circular Economy for Creativity",
      subtitle: "Single-Track Two-Day Summit (21–22 January 2027)",
      statusTag: "Single Track",
      description: "One unified summit track for all individual participants. Create an original creative asset, exchange skills across the floor, reinvent your output into a new format, and present a sustainable value model.",
      eligibility: "Open to students, creators, builders, designers & innovators",
      teamSize: "Individual Registration (₹99)",
      deliverables: "Original Asset + Transformation + Circularity Map + Value Model",
      isDraft: false,
      registrationStatus: "Open",
    },
  ],
  schedule: [
    {
      id: "s1",
      timeSlot: "10:00 AM – 11:00 AM",
      dayLabel: "Day 01",
      title: "Inauguration & Theme Launch",
      track: "Plenary Stage",
      location: "Main Auditorium, BVRIT",
      description: "Welcome and dignitary introductions, opening remarks, theme launch, and introduction to the single-track EMERGE'27 format and rules.",
      isTentative: false,
    },
    {
      id: "s2",
      timeSlot: "11:00 AM – 12:00 PM",
      dayLabel: "Day 01",
      title: "Speaker Session 1: Inside the Creator Economy",
      track: "Speaker Series",
      location: "Main Auditorium, BVRIT",
      description: "Inside the Creator Economy: From Idea to Attention. How ideas become content, attract an audience, and unlock creative reuse.",
      isTentative: false,
    },
    {
      id: "s3",
      timeSlot: "12:00 PM – 01:00 PM",
      dayLabel: "Day 01",
      title: "Sprint 1: Build Your Studio",
      track: "Creative Studio",
      location: "Studio Bays & Innovation Hub",
      description: "Teams receive Creative Asset Cards, choose direction, define audience, and plan their initial asset and future transformations.",
      isTentative: false,
    },
    {
      id: "s4",
      timeSlot: "01:30 PM – 02:15 PM",
      dayLabel: "Day 01",
      title: "Sprint 2: Create for Attention",
      track: "Creative Studio",
      location: "Studio Bays",
      description: "Rapid production of first original demonstrable asset: short video, campaign, visual story, digital concept, or product mock-up.",
      isTentative: false,
    },
    {
      id: "s5",
      timeSlot: "02:15 PM – 03:00 PM",
      dayLabel: "Day 01",
      title: "Sprint 3: The Creative Exchange",
      track: "Creative Studio",
      location: "Ecosystem Exchange Hall",
      description: "Inter-studio interaction to exchange skills, offer feedback, form collaborative partnerships, or remix assets with permission.",
      isTentative: false,
    },
    {
      id: "s6",
      timeSlot: "03:00 PM – 03:40 PM",
      dayLabel: "Day 01",
      title: "The First Drop & Feedback Showcase",
      track: "Exhibition",
      location: "Showcase Arena",
      description: "Teams display first assets, pitch purpose and next use, receive mentor critique, and set Day 2 transformation priorities.",
      isTentative: false,
    },
    {
      id: "s7",
      timeSlot: "10:00 AM – 11:00 AM",
      dayLabel: "Day 02",
      title: "Market Opens & Day 1 Recap",
      track: "Plenary Stage",
      location: "Main Auditorium, BVRIT",
      description: "Teams synthesize mentor feedback. Organisers reveal a surprise constraint or opportunity to challenge creative reinvention.",
      isTentative: false,
    },
    {
      id: "s8",
      timeSlot: "11:00 AM – 12:00 PM",
      dayLabel: "Day 02",
      title: "Speaker Session 2: From Creator to Entrepreneur",
      track: "Speaker Series",
      location: "Main Auditorium, BVRIT",
      description: "From Creator to Enterprise: Making Creativity Sustainable. Monetisation, partnerships, IP, distribution, and unit economics.",
      isTentative: false,
    },
    {
      id: "s9",
      timeSlot: "12:00 PM – 12:40 PM",
      dayLabel: "Day 02",
      title: "Sprint 4: Reinvent the Output",
      track: "Creative Studio",
      location: "Studio Bays",
      description: "Transform original asset into a second format, product, service, or experience tailored for a different audience.",
      isTentative: false,
    },
    {
      id: "s10",
      timeSlot: "12:40 PM – 01:00 PM",
      dayLabel: "Day 02",
      title: "Sprint 5: Monetise & Multiply",
      track: "Creative Studio",
      location: "Studio Bays",
      description: "Define beneficiaries, customer segments, distribution, and complete the Circularity Map to prove sustainable value.",
      isTentative: false,
    },
    {
      id: "s11",
      timeSlot: "01:30 PM – 02:00 PM",
      dayLabel: "Day 02",
      title: "Living Marketplace & Final Showcase",
      track: "Marketplace",
      location: "Living Marketplace Gallery",
      description: "Exhibition of original and transformed outputs. 100-point rubric jury evaluation covering originality, circularity, and exchange.",
      isTentative: false,
    },
    {
      id: "s12",
      timeSlot: "02:30 PM – 03:00 PM",
      dayLabel: "Day 02",
      title: "Grand Valedictory Ceremony",
      track: "Valedictory",
      location: "Main Auditorium, BVRIT",
      description: "Awards and certificates presentation, invited dignitary and faculty addresses, vote of thanks, and formal summit conclusion.",
      isTentative: false,
    },
  ],
  prizes: {
    isRevealed: true,
    announcementNote: "Awards are assessed using the official 100-point rubric rewarding creative originality (20), transformation & circularity (25), collaboration & exchange (15), audience validation (15), value model sustainability (15), and communication (10).",
    categoriesPending: [
      "Best Circular Creation",
      "Best Creative Collaboration",
      "Best Audience Connection",
      "Most Viable Creator Venture",
    ],
  },
  organizers: {
    ecell: {
      name: "E-Cell BVRIT",
      tagline: "Fostering Innovation, Building Startups & Empowering Founders",
      description: "The Entrepreneurship Cell at B V Raju Institute of Technology is a vibrant student-led movement empowering curious thinkers to build real-world startups through hands-on mentorship, incubation access, and national-level entrepreneurship summits.",
      website: "https://ecellbvrit-website.vercel.app/",
    },
    bvrit: {
      name: "B V Raju Institute of Technology",
      tagline: "Vishnu Universal Learning",
      description: "Established under Sri Vishnu Educational Society, BVRIT has stood at the forefront of technical and holistic education for decades. With state-of-the-art incubation centres, multidisciplinary labs, and a vibrant student body, BVRIT empowers the next generation of engineers, leaders, and ethical innovators.",
      website: "https://bvrit.ac.in",
    },
  },
  sponsors: [
    {
      id: "sp-title",
      name: "Google for Startups",
      tier: "Title Sponsor",
      category: "Ecosystem Pioneer",
      logoText: "Google for Startups",
      subtext: "Cloud credits, AI infrastructure & mentorship",
    },
    {
      id: "sp-powered",
      name: "Sri Vishnu Educational Society",
      tier: "Powered By",
      category: "Institutional Patron",
      logoText: "SVES",
      subtext: "Educational excellence & research innovation",
    },
    {
      id: "sp-innov",
      name: "T-Hub Innovation Hub",
      tier: "Innovation Partner",
      category: "Incubation Accelerator",
      logoText: "T-Hub",
      subtext: "Startup acceleration & venture growth",
    },
    {
      id: "sp-cloud",
      name: "AWS Activate",
      tier: "Associate Sponsor",
      category: "Cloud & Dev Infrastructure",
      logoText: "AWS",
      subtext: "Scale-ready compute & developer tooling",
    },
    {
      id: "sp-media",
      name: "YourStory Creator Network",
      tier: "Ecosystem Partner",
      category: "Media & Storytelling",
      logoText: "YourStory",
      subtext: "National spotlight for student founders",
    },
    {
      id: "sp-partner",
      name: "BVRIT Innovation Centre",
      tier: "Ecosystem Partner",
      category: "Campus Incubation Hub",
      logoText: "BIC Narsapur",
      subtext: "Prototyping labs & seed grant backing",
    },
  ],
  speakers: [
    {
      id: "speaker-day1",
      name: "Speaker 1: Content Creator",
      role: "Digital Content Creator & Media Architect",
      company: "Inside the Creator Economy",
      topic: "Inside the Creator Economy: From Idea to Attention",
      dayLabel: "Day 01 Keynote",
      timeSlot: "11:00 AM – 12:00 PM // Day 01",
      sessionObjective: "Break down the mechanics of turning creative ideas into compelling content, commanding audience attention, and adapting one piece of work into multi-channel formats without algorithmic decay.",
      takeaways: [
        "How ideas become packaged content tailored for specific audiences",
        "Adapting one creative asset into multiple formats without duplicating",
        "Audience building, consistency, and practical realities of creator work",
        "Real walkthrough of content extension and distribution loops",
        "Actionable challenge prompt applied immediately during Sprint 1"
      ],
      connectsTo: "Feeds directly into Sprint 1 (Creative Identity) & Sprint 2 (Create for Attention)",
      bio: "An accomplished creator and digital storyteller who has mastered the art of capturing mindshare and building compounding creative communities across digital platforms.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      tier: "Creator",
      socials: { linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
    },
    {
      id: "speaker-day2",
      name: "Speaker 2: Founder / Creator-Entrepreneur",
      role: "Venture Founder & Creator-Entrepreneur",
      company: "From Creator to Enterprise",
      topic: "From Creator to Enterprise: Making Creativity Sustainable",
      dayLabel: "Day 02 Keynote",
      timeSlot: "11:00 AM – 12:00 PM // Day 02",
      sessionObjective: "Demystify how creative work generates lasting value beyond its first release through resilient business models, intellectual property, strategic distribution, and perpetual reinvestment.",
      takeaways: [
        "Sustainable monetisation models, partnerships, and licensing pathways",
        "Intellectual property (IP), brand moat, and community-driven distribution",
        "Real-world case study: an asset evolving into multiple commercial offerings",
        "Navigating common pitfalls and critical mistakes when commercialising creative work",
        "Practical monetization checklist used directly in Sprints 4 & 5"
      ],
      connectsTo: "Feeds directly into Sprint 4 (Reinvent the Output) & Sprint 5 (Monetise & Multiply)",
      bio: "A pioneering creator-turned-founder who has transformed creative concepts into scalable enterprises with sustainable revenue, strategic partnerships, and thriving ecosystem networks.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      tier: "Founder",
      socials: { linkedin: "https://linkedin.com", twitter: "https://twitter.com" },
    },
  ],
  eventFlow: [
    {
      id: "flow-d1-1",
      phase: "DAY 01 • 10:00 AM – 11:00 AM",
      timeSlot: "10:00 AM – 11:00 AM // DAY 01",
      day: "Day 01",
      title: "Inauguration & Theme Launch",
      subtitle: "Welcome, Dignitary Introductions & Challenge Unveiling",
      description: "Welcome and opening remarks; introduce EMERGE'27 (21–22 January 2027) and the Circular Economy for Creativity theme; explain the single-track format, challenge rules, Creative Asset Cards, and expected deliverables.",
      tags: ["Inauguration", "Theme Launch", "Single Track"],
      icon: "Sparkles",
    },
    {
      id: "flow-d1-2",
      phase: "DAY 01 • 11:00 AM – 12:00 PM",
      timeSlot: "11:00 AM – 12:00 PM // DAY 01",
      day: "Day 01",
      title: "Speaker Session 1: Inside the Creator Economy",
      subtitle: "“Inside the Creator Economy: From Idea to Attention”",
      description: "Content creator shares how ideas become content, content attracts an audience, and audience relationships create opportunities. Includes a practical breakdown of extending one piece of content.",
      tags: ["Creator Economy", "Speaker Session 1", "Audience Building"],
      icon: "Radio",
    },
    {
      id: "flow-d1-3",
      phase: "DAY 01 • 12:00 PM – 01:00 PM",
      timeSlot: "12:00 PM – 01:00 PM // DAY 01",
      day: "Day 01",
      title: "Sprint 1: Creative Identity",
      subtitle: "Creative Asset Cards & Audience Mapping",
      description: "Participants review their Creative Asset Card, choose a creative direction, define an audience, decide what they will create, and identify initial value plus at least one future use.",
      tags: ["Sprint 1", "Asset Cards", "Identity"],
      icon: "Lightbulb",
    },
    {
      id: "flow-d1-4",
      phase: "DAY 01 • 01:30 PM – 02:15 PM",
      timeSlot: "01:30 PM – 02:15 PM // DAY 01",
      day: "Day 01",
      title: "Sprint 2: Create for Attention",
      subtitle: "Rapid Production of First Demonstrable Asset",
      description: "Participants create an initial asset: a short video, campaign, visual story, digital concept, product mock-up, service concept, or other demonstrable output.",
      tags: ["Sprint 2", "Asset Creation", "Prototyping"],
      icon: "Sparkles",
    },
    {
      id: "flow-d1-5",
      phase: "DAY 01 • 02:15 PM – 03:00 PM",
      timeSlot: "02:15 PM – 03:00 PM // DAY 01",
      day: "Day 01",
      title: "Sprint 3: The Creative Exchange",
      subtitle: "Peer Skill Trading & Collaboration",
      description: "Participants interact across the floor to exchange skills, offer constructive feedback, form collaborations, or remix work with permission. Document what the collaboration added.",
      tags: ["Sprint 3", "Creative Exchange", "Skill Trading"],
      icon: "Users",
    },
    {
      id: "flow-d1-6",
      phase: "DAY 01 • 03:00 PM – 03:40 PM",
      timeSlot: "03:00 PM – 03:40 PM // DAY 01",
      day: "Day 01",
      title: "The First Drop & Feedback Showcase",
      subtitle: "Floor Exhibition & Peer/Mentor Calibration",
      description: "Participants display or publish their work in a shared showcase with brief pitches on audience, purpose, and next use. Peer and mentor feedback sets Day 2 priorities before Day 1 closing checkpoint.",
      tags: ["The First Drop", "Showcase", "Day 1 Checkpoint"],
      icon: "TrendingUp",
    },
    {
      id: "flow-d2-1",
      phase: "DAY 02 • 10:00 AM – 11:00 AM",
      timeSlot: "10:00 AM – 11:00 AM // DAY 02",
      day: "Day 02",
      title: "Market Opens & Day 1 Recap",
      subtitle: "Feedback Synthesis & Surprise Constraint Reveal",
      description: "Participants review feedback and progress. Organisers reveal a new opportunity or constraint—such as a new audience, limited distribution, or a partnership mandate—challenging creative agility.",
      tags: ["Market Opens", "Day 1 Recap", "New Constraint"],
      icon: "Radio",
    },
    {
      id: "flow-d2-2",
      phase: "DAY 02 • 11:00 AM – 12:00 PM",
      timeSlot: "11:00 AM – 12:00 PM // DAY 02",
      day: "Day 02",
      title: "Speaker Session 2: From Creator to Entrepreneur",
      subtitle: "“From Creator to Enterprise: Making Creativity Sustainable”",
      description: "Founder or creator-entrepreneur discusses monetisation models, partnerships, intellectual property, distribution channels, community building, and sustainable business loops.",
      tags: ["Entrepreneurship", "Speaker Session 2", "Sustainable Value"],
      icon: "Sparkles",
    },
    {
      id: "flow-d2-3",
      phase: "DAY 02 • 12:00 PM – 12:40 PM",
      timeSlot: "12:00 PM – 12:40 PM // DAY 02",
      day: "Day 02",
      title: "Sprint 4: Reinvent the Output",
      subtitle: "Multi-Format Transformation & Derivative Creation",
      description: "Participants transform their original asset into another format, product, service, or experience for a different use or audience (e.g. campaign into workshop, video into learning tool).",
      tags: ["Sprint 4", "Reinvention", "Format Transformation"],
      icon: "Lightbulb",
    },
    {
      id: "flow-d2-4",
      phase: "DAY 02 • 12:40 PM – 01:00 PM",
      timeSlot: "12:40 PM – 01:00 PM // DAY 02",
      day: "Day 02",
      title: "Sprint 5: Monetise & Multiply",
      subtitle: "Value Model & Completed Circularity Map",
      description: "Participants define beneficiaries, potential paying customers, distribution mechanisms, key partners, and complete the Circularity Map showing how creative effort compounds indefinitely.",
      tags: ["Sprint 5", "Value Model", "Circularity Map"],
      icon: "TrendingUp",
    },
    {
      id: "flow-d2-5",
      phase: "DAY 02 • 01:30 PM – 02:00 PM",
      timeSlot: "01:30 PM – 02:00 PM // DAY 02",
      day: "Day 02",
      title: "Living Marketplace & Final Showcase",
      subtitle: "Ecosystem Exhibition & 100-Point Jury Evaluation",
      description: "Participants display original and transformed outputs in a gallery walk. Judges circulate using the 100-point rubric assessing originality (20), circularity (25), collaboration (15), validation (15), sustainability (15), and communication (10).",
      tags: ["Living Marketplace", "Jury Evaluation", "Gallery Walk"],
      icon: "Users",
    },
    {
      id: "flow-d2-6",
      phase: "DAY 02 • 02:00 PM – 02:30 PM",
      timeSlot: "02:00 PM – 02:30 PM // DAY 02",
      day: "Day 02",
      title: "Results & Valedictory Preparation",
      subtitle: "Scorecard Reconciliation & Awards Finalization",
      description: "Judges reconcile scores; organisers confirm winners across recognition categories; stage, certificates, awards, and AV checked for on-time valedictory commencement at 2:30 PM.",
      tags: ["Score Reconciliation", "Awards Staging"],
      icon: "RotateCcw",
    },
    {
      id: "flow-d2-7",
      phase: "DAY 02 • 02:30 PM – 03:00 PM",
      timeSlot: "02:30 PM – 03:00 PM // DAY 02",
      day: "Day 02",
      title: "Grand Valedictory Ceremony",
      subtitle: "Awards, Recognition, Dignitary Address & Vote of Thanks",
      description: "Closing remarks, presentation of awards (Best Circular Creation, Best Creative Collaboration, Best Audience Connection, Most Viable Creator Venture), invited dignitary addresses, and formal conclusion.",
      tags: ["Valedictory", "Awards", "Summit Conclusion"],
      icon: "Sparkles",
    },
  ],
  faqs: [
    {
      id: "faq-theme-1",
      question: "What is 'Circular Economy for Creativity' and how does EMERGE'27 work?",
      answer: "Rather than treating creative projects as disposable, one-time prototypes that end after a single pitch, EMERGE'27 operates as a Circular Economy for Creativity summit across 21–22 January 2027. Creative outputs—whether content, storytelling, designs, physical resources, or services—are reused, adapted, and remixed into compounding value through a 5-stage loop: (1) Create an original asset, (2) Exchange skills, (3) Reinvent into new formats or audiences, (4) Monetise with sustainable revenue/distribution, and (5) Circulate value across the community.",
      category: "Theme & Format",
      highlight: "5-Stage Compounding Loop: Create → Exchange → Reinvent → Monetise → Circulate",
      isDraft: false,
    },
    {
      id: "faq-theme-2",
      question: "How does EMERGE'27 differ from a conventional 24-hour hackathon or ideathon?",
      answer: "Traditional hackathons isolate participants in overnight coding marathons for a one-shot prototype. EMERGE'27 is designed as a daylight creative ecosystem on 21–22 January 2027. You participate during focused daytime sprints (Day 1: 10:00 AM–3:40 PM, Day 2: 10:00 AM–3:00 PM), attend 2 expert creator-entrepreneur keynotes, actively trade skills during the Creative Exchange, and exhibit your evolving work at the Living Marketplace gallery walk.",
      category: "Theme & Format",
      highlight: "Daylight sprints, cross-participant collaboration & Living Marketplace exhibition on 21–22 January 2027.",
      isDraft: false,
    },
    {
      id: "faq-theme-3",
      question: "What are Creative Asset Cards and the Creative Exchange?",
      answer: "At the start of Day 1 (Sprint 1), participants receive an exclusive Creative Asset Card containing a starting resource, prompt, or constraint. In Sprint 3 (The Creative Exchange), participants interact across the floor—trading skills, providing critique, or co-creating derivative assets with permission—proving that collaborative ecosystems generate more compounding value than isolated competition.",
      category: "Theme & Format",
      highlight: "Participants exchange skills or co-create derivative work during Sprint 3.",
      isDraft: false,
    },
    {
      id: "faq-tracks-1",
      question: "How is EMERGE'27 structured—are there multiple tracks?",
      answer: "EMERGE'27 is a single-event, single-track summit centered on the Circular Economy for Creativity. Every participant competes and collaborates on the same unified creative challenge and is evaluated on the same 100-point rubric—no separate track selection is required.",
      category: "Teams & Tracks",
      highlight: "Single-track format focused on Circular Economy for Creativity.",
      isDraft: false,
    },
    {
      id: "faq-tracks-2",
      question: "Is EMERGE'27 individual registration, and does one pass cover both days?",
      answer: "Yes! EMERGE'27 uses individual registration (₹99 per individual). A single individual registration covers both days of the event (21–22 January 2027)—there are no separate day-wise or team registrations.",
      category: "Teams & Tracks",
      highlight: "One individual registration (₹99) covers both 21 and 22 January 2027.",
      isDraft: false,
    },
    {
      id: "faq-tracks-3",
      question: "What are the key deliverables participants produce?",
      answer: "Across the two days, you will assemble a deliverable portfolio:\n• Demonstrable Original Creative Asset (video, mock-up, design, or service concept)\n• Audience & Value Statement (who it serves and what problem it addresses)\n• Derivative Transformation (second format, use, or audience reached in Sprint 4)\n• Circularity Map (simple visual showing multi-stage lifecycle & resource loops)\n• Documented Exchange Record (verified interaction/trade with peers)\n• Honest Validation Evidence (peer surveys, user reactions, or observed demand)\n• Sustainable Value Model (distribution, monetization, or partnership pathways)\n• Final Living Marketplace Display (showcase presentation for jury assessment)",
      category: "Teams & Tracks",
      highlight: "Portfolio covering asset, transformation, circularity map, and exchange record.",
      isDraft: false,
    },
    {
      id: "faq-judging-1",
      question: "How will work be evaluated? What is the 100-Point Rubric?",
      answer: "A single, transparent scorecard is used by our expert jury across the event:\n• Transformation & Circularity (25 pts): How meaningfully the asset was extended and repurposed.\n• Creative Originality (20 pts): Freshness of concept and craft of creative execution.\n• Collaboration & Exchange (15 pts): Documented mutual support and productive interaction.\n• Audience Relevance & Validation (15 pts): Clear target demographic, honest feedback, and real validation.\n• Sustainability of Value Model (15 pts): Feasible monetization, partnerships, and distribution roadmap.\n• Communication & Demonstration (10 pts): Clarity and conviction during the Living Marketplace showcase.",
      category: "Judging & Awards",
      highlight: "100-point transparent framework: 25 pts Circularity + 20 pts Originality + 15 pts Collaboration + 15 pts Validation + 15 pts Value Model + 10 pts Communication.",
      isDraft: false,
    },
    {
      id: "faq-judging-2",
      question: "What awards and recognition categories will be presented?",
      answer: "During the Grand Valedictory Ceremony on Day 2 (22 January 2027) at 2:30 PM, the jury will present honors across 4 core categories:\n• 🏆 Best Circular Creation (most ingenious multi-lifecycle reinvention)\n• 🤝 Best Creative Collaboration (most impactful synergy in the Exchange)\n• 🎯 Best Audience Connection (highest demonstrated traction and community feedback)\n• 💡 Most Viable Creator Venture (strongest commercial sustainability and value roadmap)\n\nIn addition, verified participants receive an official Certificate of Participation from E-Cell BVRIT.",
      category: "Judging & Awards",
      highlight: "4 official awards plus Certificate of Participation for verified attendees.",
      isDraft: false,
    },
    {
      id: "faq-schedule-1",
      question: "Who are the keynote speakers and what are the daily timings for 21–22 January 2027?",
      answer: "EMERGE'27 features two tailored masterclasses at BVRIT Narsapur across 21–22 January 2027:\n\n• Day 1 (21 January 2027, 11:00 AM – 12:00 PM): 'Inside the Creator Economy: From Idea to Attention' covering content packaging, audience building, multi-channel adaptation, and the Sprint 1 challenge prompt (Day 1 runs 10:00 AM – 3:40 PM).\n\n• Day 2 (22 January 2027, 11:00 AM – 12:00 PM): 'From Creator to Enterprise: Making Creativity Sustainable' exploring monetization models, IP protection, and distribution checklists (Day 2 runs 10:00 AM – 3:00 PM, concluding with the Grand Valedictory at 2:30 PM).",
      category: "Speakers & Schedule",
      highlight: "21–22 January 2027: Day 1 (10:00 AM–3:40 PM) + Day 2 (10:00 AM–3:00 PM with Valedictory at 2:30 PM).",
      isDraft: false,
    },
    {
      id: "faq-reg-1",
      question: "What is the ₹99 registration fee, what does it include, and how do I pay?",
      answer: "The individual registration fee is ₹99 and covers full 2-day single-track entry on 21–22 January 2027, both keynote masterclasses, creative sprint access, Living Marketplace showcase, and a Certificate of Participation.\n\nTo pay, complete Section A with your participant details, then in Step 2 scan the UPI QR code or send ₹99 directly via UPI to yeswanthdasari1412-1@oksbi (Payee: YESWANTH DASARI), enter your UTR / Transaction Reference Number, and upload your payment screenshot. Your submission will be reviewed by the E-Cell team (initial status: Pending verification).",
      category: "Registration & Fees",
      highlight: "₹99 individual pass covering 21–22 January 2027 via UPI to yeswanthdasari1412-1@oksbi (reviewed after submission).",
      isDraft: false,
    },
  ],
  socials: {
    instagram: "https://instagram.com/ecell_bvrit",
    linkedin: "https://linkedin.com/company/e-cell-bvrit",
    twitter: "https://twitter.com/ecell_bvrit",
    email: "ecell@bvrit.ac.in",
  },
};


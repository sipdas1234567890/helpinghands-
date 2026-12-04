import type { CmsStoreData } from "@/types/cms";

export const BUSINESS_VERTICALS = [
  {
    id: "assistive-tech",
    number: "01",
    title: "Assistive Technology & Accessibility Solutions",
    shortTitle: "Assistive Technology",
    summary:
      "Designing communication aids, smart wearables, and custom assistive technologies—led by GloveCom—alongside clinical validation and pilot deployment with hospitals and rehabilitation centres.",
    introduction:
      "Designing, building, refining, and validating assistive communication and accessibility technologies anchored by GloveCom.",
    problemsAddressed:
      "Communication barriers between signers and non-signers; rigid generic aids; need for clinical validation prior to deployment.",
    servicesOffered: [
      "Assistive product development",
      "Accessibility innovation",
      "Sign language translation",
      "Smart wearables",
      "Custom assistive solutions",
      "Hospital/rehab collaborations",
      "Pilot testing & validation",
    ],
    targetAudience:
      "Hospitals, rehabilitation centres, speech/hearing care clinics, accessibility bodies, approved pilot partners.",
    deliveryAndOutcomes:
      "Context discovery, prototype iteration, supervised clinical/pilot validation → clearer communication workflows & validated insights.",
    collaborationTrack: "Clinical validation & pilot studies.",
    ctaHref: "/contact?type=assistive-tech",
    ctaLabel: "Enquire About Assistive Tech",
  },
  {
    id: "hackathon-startup",
    number: "02",
    title: "Hackathon, Innovation & Startup Development",
    shortTitle: "Hackathon & Startup Dev",
    summary:
      "Equipping school and college students, aspiring entrepreneurs, and early startups with ideation, design thinking, prototype and MVP guidance, Business Model Canvas (BMC) work, and pitch readiness.",
    introduction:
      "Structured mentorship, workshops, and programmes helping students and founders turn ideas into prototypes and pitch-ready ventures.",
    problemsAddressed:
      "Unstructured hackathon preparation, weak problem framing, incomplete prototypes/MVPs, and unclear business models or pitches.",
    servicesOffered: [
      "Hackathon prep & mentorship",
      "Technical project guidance",
      "Ideation & design thinking",
      "Prototype & MVP guidance",
      "BMC prep",
      "Pitch deck & pitching training",
      "EDPs & institutional innovation",
    ],
    targetAudience:
      "School & college students, aspiring entrepreneurs, early startups, colleges, E-Cells & innovation cells.",
    deliveryAndOutcomes:
      "Bootcamps, workshops, mentorship sprints, mock pitches → clearer problem-solution fit, early prototypes/MVPs, structured BMCs & pitches.",
    collaborationTrack: "Campus innovation drives & E-Cell cohorts.",
    ctaHref: "/contact?type=hackathon-startup",
    ctaLabel: "Plan Innovation Cohort",
  },
  {
    id: "edtech-training",
    number: "03",
    title: "EdTech & Practical Technology Training",
    shortTitle: "EdTech Training",
    summary:
      "Advancing embedded systems, IoT, robotics, and electronics learning through physical hardware kits, game-based and project-based learning, and trainer-led practical sessions for schools and colleges.",
    introduction:
      "Hands-on technical education combining physical hardware learning kits, game-based/project-based learning, and trainer-led sessions.",
    problemsAddressed:
      "Over-reliance on passive theory that leaves learners hesitant with real circuits, microcontrollers, sensors, and connected systems.",
    servicesOffered: [
      "Embedded systems education",
      "IoT, robotics & electronics",
      "Physical hardware learning kits",
      "Game-based & project-based learning",
      "Trainer-led practical sessions for schools & colleges",
    ],
    targetAudience:
      "Schools, engineering/science colleges, technical training institutes, and student cohorts.",
    deliveryAndOutcomes:
      "On-campus practical labs, kit-assisted modules, guided builds → hands-on hardware confidence & working student projects.",
    collaborationTrack: "School STEM/robotics labs & college skill tracks.",
    ctaHref: "/contact?type=edtech-training",
    ctaLabel: "Request Training Proposal",
  },
] as const;

export const SUPPORTING_CAPABILITIES = [
  "AI / ML",
  "Embedded Systems",
  "IoT",
  "PCB Design",
  "Electronics",
  "Full-Stack Software",
] as const;

export const PARTNERSHIP_TRACKS = [
  {
    id: "hospital",
    number: "01",
    title: "Hospital Collaborations",
    audience: "Hospitals, Rehabilitation Centres & Speech/Hearing Clinics",
    description:
      "Assistive technology validation, rehabilitation and clinical feedback, and structured pilot testing for GloveCom and accessibility tools.",
    ctaHref: "/contact?type=glovecom-pilot",
    ctaLabel: "Discuss Clinical Pilot",
  },
  {
    id: "school",
    number: "02",
    title: "School Partnerships",
    audience: "K-12 Schools & STEM Labs",
    description:
      "Age-appropriate electronics, robotics, physical hardware kits, game-based tech learning, and foundational ideation workshops.",
    ctaHref: "/contact?type=edtech-training",
    ctaLabel: "Book School Programme",
  },
  {
    id: "college",
    number: "03",
    title: "College Partnerships",
    audience: "Engineering & Degree Colleges, E-Cells & Innovation Cells",
    description:
      "Hackathon prep bootcamps, technical training tracks, prototype/MVP guidance, BMC & pitch workshops, and campus innovation support.",
    ctaHref: "/contact?type=hackathon-startup",
    ctaLabel: "Partner for Campus Track",
  },
  {
    id: "institutional-training",
    number: "04",
    title: "Institutional Training Partnerships",
    audience: "Technical Training Institutes & Academic Departments",
    description:
      "Tailored embedded systems, IoT, robotics, and practical hardware programmes aligned with academic or skill development goals.",
    ctaHref: "/contact?type=edtech-training",
    ctaLabel: "Plan Institutional Training",
  },
  {
    id: "startup-ecosystem",
    number: "05",
    title: "Startup Ecosystem Partnerships",
    audience: "Incubators, Accelerators & Innovation Hubs",
    description:
      "Joint mentorship and pitch readiness programmes with incubators, E-Cells, and innovation hubs supporting early builders.",
    ctaHref: "/contact?type=partnership",
    ctaLabel: "Connect Ecosystem Hub",
  },
  {
    id: "corporate",
    number: "06",
    title: "Corporate Collaborations",
    audience: "Corporate Innovation & CSR Initiatives",
    description:
      "Structured student/innovation initiatives, ecosystem support, or accessibility and EdTech collaborations. Specific corporate/CSR terms are defined per agreement.",
    ctaHref: "/contact?type=partnership",
    ctaLabel: "Explore Collaboration",
  },
] as const;

export const INITIAL_CMS_DATA: CmsStoreData = {
  config: {
    companyName: "Helping Hands",
    tagline: "A Voice for Voiceless",
    positioning: "An Assistive Technology, Innovation & EdTech Startup",
    legalEntityName: "",
    confirmedLocation: "",
    officialEmail: "",
    officialPhone: "",
    whatsappNumber: "",
    socialLinks: {
      linkedin: "",
      instagram: "",
      youtube: "",
      x: "",
    },
    heroHeadline: "Technology That Gives Every Voice a Bridge.",
    heroSubheadline:
      "Helping Hands — A Voice for Voiceless — is an assistive technology, innovation, and EdTech startup developing accessible communication tools like GloveCom, mentoring student builders and founders, and driving hands-on technical learning.",
    heroPrimaryCtaLabel: "Explore GloveCom",
    heroSecondaryCtaLabel: "Partner With Us",
    finalCtaHeading: "Ready to Collaborate, Train, or Pilot Assistive Technology?",
    finalCtaBody:
      "Whether you represent a hospital, school, college, startup ecosystem, or student team, connect with Helping Hands to discuss pilots, programmes, or partnerships.",
    verifiedTestimonialsEnabled: false,
    founder: {
      name: "Founder Profile Pending Confirmation",
      role: "Founder & Leadership — Helping Hands",
      bio: "Verified founder biography and portrait are scheduled for integration upon final founder handover sign-off.",
      portraitUrl: "",
      isConfirmed: false,
    },
    team: [],
    institutionalPartners: [
      {
        id: "partner-nirmaan",
        name: "IIT Madras Nirmaan",
        category: "Startup Incubation",
        collaborationScope: "Pre-incubation / incubation support for Helping Hands & GloveCom (2026).",
        year: "2026",
        logoPermissionConfirmed: false,
      },
      {
        id: "partner-jalappa",
        name: "Jalappa Foundation",
        category: "Clinical Validation & Pilot Partner",
        collaborationScope: "Doctor validation and structured pilot testing for GloveCom (2026).",
        year: "2026",
        logoPermissionConfirmed: false,
      },
    ],
    testimonials: [],
  },
  achievements: [
    {
      id: "ms-2023-1",
      year: 2023,
      title: "GloveCom initiated",
      category: "Product Milestone",
      filterGroup: "Product Milestones",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: initiation record",
      featured: true,
    },
    {
      id: "ms-2023-2",
      year: 2023,
      title: "State Second – Tantechnova",
      category: "Competition Win (2nd)",
      filterGroup: "Wins",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: official certificate",
    },
    {
      id: "ms-2023-3",
      year: 2023,
      title: "National Second – Solve for Society (₹7,000)",
      category: "Competition Win (2nd)",
      filterGroup: "Wins",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: official certificate",
      prizeOrNote: "₹7,000",
    },
    {
      id: "ms-2023-4",
      year: 2023,
      title: "Special Category B-Plan recognition – ThinkStartup",
      category: "Recognition",
      filterGroup: "Recognition & Awards",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: category & record",
    },
    {
      id: "ms-2024-1",
      year: 2024,
      title: "Technoxian Innovation Challenge – International",
      category: "International Challenge",
      filterGroup: "Showcases & Events",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: exact placement",
    },
    {
      id: "ms-2024-2",
      year: 2024,
      title: "Impairathon finalist",
      category: "Finalist",
      filterGroup: "Finalists",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: finalist record",
    },
    {
      id: "ms-2025-1",
      year: 2025,
      title: "Hardware Hackathon Second Prize (₹15,000)",
      category: "Competition Win (2nd)",
      filterGroup: "Wins",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: event name & record",
      prizeOrNote: "₹15,000",
    },
    {
      id: "ms-2025-2",
      year: 2025,
      title: "Entrepreneurship Catalyst Award – IIT Delhi / ThinkStartup",
      category: "Award",
      filterGroup: "Recognition & Awards",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: official award record",
      featured: true,
    },
    {
      id: "ms-2025-3",
      year: 2025,
      title: "First National Startup Yuva Pitch Fest – Young Indians at IIT Madras (₹50,000)",
      category: "Pitch Win (1st)",
      filterGroup: "Wins",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: official award record",
      prizeOrNote: "₹50,000",
      featured: true,
    },
    {
      id: "ms-2025-4",
      year: 2025,
      title: "Bharat Billion Impact Challenge 2.0 – National First / Winner (₹50,000)",
      category: "Competition Win (1st)",
      filterGroup: "Wins",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: official award record",
      prizeOrNote: "₹50,000",
      featured: true,
    },
    {
      id: "ms-2025-5",
      year: 2025,
      title: "Yi Coimbatore Best College Recognition",
      category: "Recognition",
      filterGroup: "Recognition & Awards",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: scope & permission",
    },
    {
      id: "ms-2026-1",
      year: 2026,
      title: "Simulation Hackathon Second Prize",
      category: "Competition Win (2nd)",
      filterGroup: "Wins",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: event name & record",
    },
    {
      id: "ms-2026-2",
      year: 2026,
      title: "IIT Madras Nirmaan incubation",
      category: "Incubation",
      filterGroup: "Incubation",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: cohort & logo approval",
      featured: true,
    },
    {
      id: "ms-2026-3",
      year: 2026,
      title: "Genesis NextGen Startup Summit exhibitor",
      category: "Summit Exhibitor",
      filterGroup: "Showcases & Events",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: event record",
    },
    {
      id: "ms-2026-4",
      year: 2026,
      title: "International AI Conclave at VIT Chennai",
      category: "Showcase / Event",
      filterGroup: "Showcases & Events",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: exact role/record",
    },
    {
      id: "ms-2026-5",
      year: 2026,
      title: "Pitch Karo finalist – Pragati Maidan",
      category: "Finalist",
      filterGroup: "Finalists",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: finalist record",
    },
    {
      id: "ms-2026-6",
      year: 2026,
      title: "Yuva Pitch First Prize",
      category: "Pitch Win (1st)",
      filterGroup: "Wins",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: event edition & record",
    },
    {
      id: "ms-2026-7",
      year: 2026,
      title: "SRTN Yuva finalist – Hosur",
      category: "Finalist",
      filterGroup: "Finalists",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: finalist record",
    },
    {
      id: "ms-2026-8",
      year: 2026,
      title: "Jalappa Foundation doctor validation and pilot testing",
      category: "Clinical Validation / Pilot",
      filterGroup: "Clinical Validation",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: pilot approval & scope",
      featured: true,
    },
    {
      id: "ms-2026-9",
      year: 2026,
      title: "Yi Future 6.0 Coimbatore – Accessibility Category First Prize",
      category: "Category Win (1st)",
      filterGroup: "Wins",
      verificationStatus: "pending_verification",
      verificationNote: "Verify before publishing: official award record",
      featured: true,
    },
  ],
  products: [
    {
      id: "prod-glovecom",
      slug: "glovecom",
      name: "GloveCom",
      tagline: "Customisable Sign Language Translator Glove",
      shortSummary:
        "GloveCom is designed to translate sign language gestures into accessible communication outputs, supporting smoother interaction between signing individuals and non-signing peers, educators, and care teams.",
      vertical: "Assistive Technology & Accessibility Solutions",
      initiatedYear: 2023,
      developmentStage: "Active Refinement & Doctor-Led Pilot Evaluation (2026)",
      problemStatement:
        "Sign language users frequently experience communication friction when interacting with non-signing peers, educators, and healthcare staff. Generic communication tools often ignore individual signing styles and practical clinical environments.",
      solution:
        "GloveCom is a customisable sign language translator glove designed to interpret hand and gesture inputs and bridge communication between signers and surrounding listeners or care teams—adapting to user and context requirements rather than assuming rigid one-size-fits-all usage.",
      howItWorks: [
        {
          step: "01",
          title: "Wearable Gesture Capture",
          description:
            "A wearer performs natural sign language gestures using the lightweight wearable glove while onboard sensing captures hand and gesture signals.",
        },
        {
          step: "02",
          title: "Signal Interpretation & Adaptation",
          description:
            "Embedded processing and software/AI/ML models interpret recognised gesture patterns with support for user-specific calibration.",
        },
        {
          step: "03",
          title: "Accessible Communication Output",
          description:
            "Recognised inputs are translated into accessible communication outputs for peers, educators, or clinical care teams.",
        },
        {
          step: "04",
          title: "Iterative Pilot Calibration",
          description:
            "Structured feedback from doctors and rehabilitation teams informs ongoing ergonomic and contextual refinement.",
        },
      ],
      keyFeatures: [
        {
          title: "Wearable Hand Form Factor",
          description:
            "Engineered as an accessible wearable communication aid suited for everyday interaction and supervised pilot sessions.",
        },
        {
          title: "Customisable Gesture & User Adaptation",
          description:
            "Designed to adapt to individual user patterns and communication contexts instead of enforcing rigid one-size-fits-all templates.",
        },
        {
          title: "Structured Clinical & Institutional Pilot Readiness",
          description:
            "Developed alongside doctor validation and pilot evaluation workflows with hospital and rehabilitation partners.",
        },
      ],
      technologyOverview: {
        summary:
          "GloveCom integrates wearable/embedded hardware, electronics, gesture/signal processing, and software/AI/ML capabilities within Helping Hands' Assistive Technology & Accessibility Solutions vertical.",
        supportingDomains: [
          "Wearable & Embedded Hardware",
          "Electronics & PCB Design",
          "Gesture & Signal Processing",
          "Software & AI/ML Integration",
        ],
        specsStatusNote:
          "Verified sensor architecture, output formats, and formal hardware specification sheets will be published here upon final Founder engineering sign-off.",
      },
      applications: [
        "Hospital and clinical consultation support",
        "Speech, hearing & rehabilitation centres",
        "Inclusive classrooms and educational spaces",
        "Structured institutional pilot validation programmes",
      ],
      validationMilestones: [
        "Initiated in 2023 alongside Helping Hands' assistive technology founding vision",
        "Progressed through state, national, and international innovation showcases (2023–2025)",
        "Incubated at IIT Madras Nirmaan (2026)",
        "Doctor validation and pilot testing with Jalappa Foundation (2026)",
      ],
      isFlagship: true,
      ctaType: "glovecom-pilot",
      ctaLabel: "Enquire for Pilot / Validation",
    },
  ],
  programmes: [
    {
      id: "prog-hackathon",
      track: "hackathon-startup",
      title: "Hackathon Training",
      audience: "School & College Students",
      summary:
        "End-to-end hackathon readiness covering problem selection, rapid technical execution, prototype scoping, and crisp presentation delivery.",
      deliverables: [
        "Problem statement framing & validation",
        "Rapid technical architecture & scoping",
        "Working prototype execution sprints",
        "Stage demo & jury Q&A readiness",
      ],
      formats: ["1-Day Intensive", "Multi-Day Bootcamp", "Pre-Event Campus Sprint"],
      ctaType: "programme-enquiry",
    },
    {
      id: "prog-innovation",
      track: "hackathon-startup",
      title: "Innovation Workshops",
      audience: "Schools, Colleges & E-Cells",
      summary:
        "Structured ideation and design thinking workshops helping learners move from vague curiosity to well-defined real-world problem statements.",
      deliverables: [
        "Human-centered design thinking exercises",
        "Field problem discovery frameworks",
        "Concept validation & feasibility mapping",
        "Team ideation clinics",
      ],
      formats: ["Half-Day / 1-Day Workshop", "Campus Innovation Drive"],
      ctaType: "programme-enquiry",
    },
    {
      id: "prog-startup-dev",
      track: "hackathon-startup",
      title: "Startup Development Programmes",
      audience: "Aspiring Entrepreneurs & Early Founders",
      summary:
        "Practical guidance across prototype & MVP scoping, Business Model Canvas (BMC) preparation, pitch deck structuring, and pitching training.",
      deliverables: [
        "Prototype & MVP scoping guidance",
        "Business Model Canvas (BMC) workshops",
        "Investor & competition pitch deck structuring",
        "Mock pitch panels & feedback",
      ],
      formats: ["Cohort Mentorship", "Bootcamp", "E-Cell Accelerator Module"],
      ctaType: "hackathon-startup",
    },
    {
      id: "prog-edp",
      track: "hackathon-startup",
      title: "Entrepreneurship Programmes (EDPs)",
      audience: "Colleges, Innovation Cells & Student Founders",
      summary:
        "Structured venture-building tracks guiding student builders and early founders from initial concept toward institutional readiness.",
      deliverables: [
        "Entrepreneurship Development Programme (EDP) tracks",
        "Customer & stakeholder discovery guidance",
        "Go-to-market foundations for hardware/software teams",
        "Institutional showcase preparation",
      ],
      formats: ["Multi-Week Campus Track", "Custom Institutional EDP"],
      ctaType: "hackathon-startup",
    },
    {
      id: "prog-embedded",
      track: "edtech-training",
      title: "Embedded Systems Training",
      audience: "Engineering Colleges & Technical Institutes",
      summary:
        "Hands-on training in microcontrollers, hardware-software interfacing, and practical I/O builds that bridge theory and real hardware.",
      deliverables: [
        "Microcontroller architecture & programming",
        "Sensor/actuator interfacing & I/O workflows",
        "Debugging real circuits & firmware",
        "Guided working hardware mini-projects",
      ],
      formats: ["Hands-On Lab Workshop", "Multi-Week Lab Module", "College Skill Track"],
      ctaType: "edtech-training",
    },
    {
      id: "prog-iot",
      track: "edtech-training",
      title: "IoT Training",
      audience: "Colleges & Technical Student Cohorts",
      summary:
        "Practical connected-systems training covering connected sensors, telemetry data flow, and end-to-end IoT prototype builds.",
      deliverables: [
        "Connected sensor nodes & communication protocols",
        "Real-time data flow & dashboard integration",
        "End-to-end IoT working prototype build",
        "Practical troubleshooting methodology",
      ],
      formats: ["Bootcamp", "Multi-Week Lab Module", "Custom Academic Track"],
      ctaType: "edtech-training",
    },
    {
      id: "prog-robotics",
      track: "edtech-training",
      title: "Robotics & Electronics Learning",
      audience: "Schools & Colleges",
      summary:
        "Practical training on circuits, sensors, actuators, and robotics builds powered by physical hardware learning kits.",
      deliverables: [
        "Foundational electronics & safe circuit assembly",
        "Sensor-driven robotics logic & actuator control",
        "Physical hardware learning kit modules",
        "Age-appropriate school & college progression",
      ],
      formats: ["1-Day / Multi-Day Workshop", "School STEM Lab Track"],
      ctaType: "edtech-training",
    },
    {
      id: "prog-practical-kits",
      track: "edtech-training",
      title: "Practical Hardware & Game-Based Programmes",
      audience: "Schools, Colleges & Institutional Cohorts",
      summary:
        "Game-based and project-based learning tracks delivered through trainer-led practical sessions with physical hardware kits.",
      deliverables: [
        "Game-based technical concept reinforcement",
        "Project-based hardware build challenges",
        "Trainer-led in-person practical facilitation",
        "Customised alignment with academic calendars",
      ],
      formats: ["Workshop", "Term-Aligned Institutional Programme"],
      ctaType: "programme-enquiry",
    },
  ],
  enquiries: [],
  faqs: [
    {
      id: "faq-1",
      category: "GloveCom & Pilots",
      question: "What is the current development stage of GloveCom?",
      answer:
        "Initiated in 2023, GloveCom is currently in active refinement alongside incubation at IIT Madras Nirmaan (2026) and doctor validation and pilot testing with Jalappa Foundation (2026). All details shared on this site reflect verified current milestones rather than exaggerated commercial claims.",
    },
    {
      id: "faq-2",
      category: "GloveCom & Pilots",
      question: "How can a hospital or rehabilitation centre initiate a pilot or validation study?",
      answer:
        "Hospitals, speech and hearing clinics, and rehabilitation centres can submit a structured request via our Contact page with the 'GloveCom Pilot / Assistive Technology' category pre-selected. Our team coordinates context discovery, supervised validation protocols, and pilot feedback alignment.",
    },
    {
      id: "faq-3",
      category: "GloveCom & Pilots",
      question: "Why are detailed sensor schematics not published publicly yet?",
      answer:
        "To maintain strict technical accuracy and engineering integrity, verified sensor architecture, output formats, and formal hardware specification sheets are released only after formal engineering sign-off.",
    },
    {
      id: "faq-4",
      category: "Programmes & EdTech",
      question: "How do Helping Hands' EdTech programmes differ from passive theory classes?",
      answer:
        "Every programme in Vertical 3 is built around physical hardware learning kits, embedded systems, IoT, robotics, and electronics builds—delivered through game-based and project-based learning in trainer-led practical sessions.",
    },
    {
      id: "faq-5",
      category: "Programmes & EdTech",
      question: "Are school and college programmes delivered in the same format?",
      answer:
        "No. School programmes focus on age-appropriate electronics, robotics, hardware kits, game-based learning, and foundational ideation. College programmes go deeper into embedded systems, IoT, robotics, hackathon bootcamps, design thinking, BMC, MVP scoping, and pitch training. Specific durations and batch sizes are confirmed per institution.",
    },
    {
      id: "faq-6",
      category: "Mentorship & Hackathons",
      question: "What does Hackathon & Startup Development mentorship cover?",
      answer:
        "We guide school and college students, aspiring entrepreneurs, and early startups through problem framing, design thinking, prototype & MVP scoping, Business Model Canvas (BMC) preparation, pitch deck structuring, and mock pitch readiness.",
    },
    {
      id: "faq-7",
      category: "Partnerships",
      question: "Does Helping Hands offer standalone IT outsourcing or software agency services?",
      answer:
        "No. Helping Hands is an Assistive Technology, Innovation & EdTech Startup. Engineering domains such as AI/ML, Embedded Systems, IoT, PCB design, electronics, and full-stack software are applied strictly within our three core verticals.",
    },
  ],
  events: [
    {
      id: "evt-1",
      title: "Institutional Hackathon Readiness Bootcamp",
      category: "Hackathon & Startup Dev",
      dateLabel: "Scheduled by Institutional Request",
      modeOrLocation: "On-Campus / Hybrid (India)",
      summary:
        "Intensive 1-to-2 day campus sprint helping student teams move from problem selection to working prototype scope and jury-ready pitch decks.",
      status: "Open for Institutional Booking",
      ctaType: "hackathon-startup",
    },
    {
      id: "evt-2",
      title: "Hands-On Embedded Systems & IoT Hardware Workshop",
      category: "EdTech & Practical Training",
      dateLabel: "Scheduled per Academic Calendar",
      modeOrLocation: "On-Campus Physical Kit Lab",
      summary:
        "Trainer-led practical lab using physical hardware learning kits covering sensors, microcontroller I/O, and end-to-end prototype assembly.",
      status: "Open for Institutional Booking",
      ctaType: "edtech-training",
    },
    {
      id: "evt-3",
      title: "GloveCom Clinical Feedback & Pilot Review Sessions",
      category: "Assistive Technology",
      dateLabel: "Ongoing 2026 Pilot Cycle",
      modeOrLocation: "Approved Partner Clinics & Rehab Centres",
      summary:
        "Structured doctor validation and usability evaluation sessions supporting iterative refinement of GloveCom for real-world signing contexts.",
      status: "Upcoming",
      ctaType: "glovecom-pilot",
    },
  ],
  blogPosts: [
    {
      id: "post-1",
      slug: "why-customisation-matters-in-assistive-communication",
      title: "Why Customisation Matters in Sign Language Assistive Wearables",
      category: "Assistive Technology",
      tags: ["GloveCom", "Accessibility", "Clinical Validation"],
      readingTime: "4 min read",
      publishedLabel: "Editorial Insight",
      excerpt:
        "Human gesture expression is deeply personal. Designing assistive communication tools around adaptability and clinical feedback rather than rigid assumptions makes real-world adoption possible.",
      contentParagraphs: [
        "Communication aids frequently struggle in everyday environments when they assume every user signs with identical cadence, hand geometry, or context. In clinical consultations, classrooms, and peer conversations, rigid one-size-fits-all hardware creates friction instead of removing it.",
        "Initiated in 2023, GloveCom was approached from the ground up as a customisable sign language translator glove—allowing adaptation to individual user patterns and communication contexts within Helping Hands' Assistive Technology & Accessibility Solutions vertical.",
        "Through structured doctor validation and pilot testing with partners such as Jalappa Foundation alongside incubation support at IIT Madras Nirmaan, engineering refinement stays grounded in actual clinical and human workflows rather than laboratory assumptions.",
      ],
    },
    {
      id: "post-2",
      slug: "from-classroom-theory-to-hackathon-ready-prototypes",
      title: "Bridging Classroom Theory and Hackathon-Ready Hardware Execution",
      category: "Innovation & EdTech",
      tags: ["Hackathon Training", "Embedded Systems", "MVP Guidance"],
      readingTime: "5 min read",
      publishedLabel: "Editorial Insight",
      excerpt:
        "Why moving students from passive slide-deck theory to physical hardware kits, disciplined problem framing, and structured Business Model Canvases unlocks technical confidence.",
      contentParagraphs: [
        "Many student teams enter hackathons or early startup competitions with enthusiasm, yet run into preventable roadblocks: oversized problem statements, unbuilt hardware assumptions, and pitch decks disconnected from user reality.",
        "Across Vertical 2 (Hackathon, Innovation & Startup Development) and Vertical 3 (EdTech & Practical Technology Training), Helping Hands connects hands-on embedded systems, IoT, and robotics kit learning directly with disciplined prototype scoping, Business Model Canvas workshops, and pitch readiness.",
        "When learners wire real circuits, test sensors under constraints, and articulate clear problem-solution fit, technical learning shifts from memorisation to execution-first confidence.",
      ],
    },
  ],
  careers: [
    {
      id: "car-1",
      title: "Embedded Systems & Hardware Prototyping Intern",
      type: "Internship",
      vertical: "Assistive Technology & EdTech Kits",
      mode: "India (Hybrid / Lab-Aligned)",
      summary:
        "Support microcontroller prototyping, sensor integration, PCB validation, and physical hardware kit testing across GloveCom and EdTech lab modules.",
    },
    {
      id: "car-2",
      title: "Technical Training & Robotics Workshop Facilitator",
      type: "Training Facilitator",
      vertical: "EdTech & Practical Technology Training",
      mode: "On-Campus / Regional Travel",
      summary:
        "Deliver trainer-led practical hardware, IoT, and robotics sessions using game-based and project-based learning modules for school and college cohorts.",
    },
    {
      id: "car-3",
      title: "Full-Stack & AI/ML Software Contributor",
      type: "Engineering Contributor",
      vertical: "Assistive Technology & Startup Tools",
      mode: "Remote / Hybrid",
      summary:
        "Contribute to gesture-signal software pipelines, accessible user interfaces, and internal startup tooling strictly supporting Helping Hands' three core verticals.",
    },
  ],
};

export type EnquiryType =
  | "assistive-tech"
  | "glovecom-pilot"
  | "hackathon-startup"
  | "edtech-training"
  | "partnership"
  | "programme-enquiry"
  | "general";

export type EnquiryStatus = "new" | "in_review" | "contacted" | "archived";

export interface EnquiryRecord {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  organisation?: string;
  enquiryType: EnquiryType;
  message: string;
  sourcePage?: string;
  status: EnquiryStatus;
}

export type AchievementFilterGroup =
  | "Wins"
  | "Finalists"
  | "Showcases & Events"
  | "Incubation"
  | "Clinical Validation"
  | "Recognition & Awards"
  | "Product Milestones";

export type VerificationStatus = "pending_verification" | "verified";

export interface AchievementMilestone {
  id: string;
  year: 2023 | 2024 | 2025 | 2026;
  title: string;
  category: string;
  filterGroup: AchievementFilterGroup;
  verificationStatus: VerificationStatus;
  verificationNote: string;
  prizeOrNote?: string;
  featured?: boolean;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortSummary: string;
  vertical: "Assistive Technology & Accessibility Solutions";
  initiatedYear: number;
  developmentStage: string;
  problemStatement: string;
  solution: string;
  howItWorks: Array<{
    step: string;
    title: string;
    description: string;
  }>;
  keyFeatures: Array<{
    title: string;
    description: string;
  }>;
  technologyOverview: {
    summary: string;
    supportingDomains: string[];
    specsStatusNote: string;
  };
  applications: string[];
  validationMilestones: string[];
  isFlagship: boolean;
  ctaType: EnquiryType;
  ctaLabel: string;
}

export type ProgrammeTrack = "hackathon-startup" | "edtech-training";

export interface ProgrammeItem {
  id: string;
  track: ProgrammeTrack;
  title: string;
  audience: string;
  summary: string;
  deliverables: string[];
  formats: string[];
  ctaType: EnquiryType;
}

export interface FounderProfile {
  name: string;
  role: string;
  bio: string;
  portraitUrl: string;
  isConfirmed: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  portraitUrl: string;
  isConfirmed: boolean;
}

export interface InstitutionalPartner {
  id: string;
  name: string;
  category: string;
  collaborationScope: string;
  year: string;
  logoPermissionConfirmed: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  institution: string;
  writtenPermissionConfirmed: boolean;
}

export interface SiteConfig {
  companyName: string;
  tagline: string;
  positioning: string;
  legalEntityName: string;
  confirmedLocation: string;
  officialEmail: string;
  officialPhone: string;
  whatsappNumber: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
    youtube: string;
    x: string;
  };
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCtaLabel: string;
  heroSecondaryCtaLabel: string;
  finalCtaHeading: string;
  finalCtaBody: string;
  verifiedTestimonialsEnabled: boolean;
  founder: FounderProfile;
  team: TeamMember[];
  institutionalPartners: InstitutionalPartner[];
  testimonials: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  category: "GloveCom & Pilots" | "Programmes & EdTech" | "Mentorship & Hackathons" | "Partnerships";
  question: string;
  answer: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  modeOrLocation: string;
  summary: string;
  status: "Upcoming" | "Open for Institutional Booking" | "Completed Showcase";
  ctaType: EnquiryType;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  readingTime: string;
  publishedLabel: string;
  excerpt: string;
  contentParagraphs: string[];
}

export interface CareerRole {
  id: string;
  title: string;
  type: "Internship" | "Engineering Contributor" | "Training Facilitator";
  vertical: string;
  mode: string;
  summary: string;
}

export interface CmsStoreData {
  config: SiteConfig;
  achievements: AchievementMilestone[];
  products: ProductItem[];
  programmes: ProgrammeItem[];
  enquiries: EnquiryRecord[];
  faqs: FaqItem[];
  events: EventItem[];
  blogPosts: BlogPost[];
  careers: CareerRole[];
}

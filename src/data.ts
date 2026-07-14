import { ProgramItem, DimensionItem, Mentor, RaipurCenter } from "./types";

export const MOTTO = "Empowering Communication, Enriching Personality";

export const PROGRAMS_DATA: ProgramItem[] = [
  {
    title: "Student Program",
    badge: "Campus to Corporate",
    audience: "Students, Graduates, & Career Aspirants",
    vibe: "Ideal for fresh minds who want to build a stellar background, secure placements, and conquer stage fright.",
    highlights: [
      "Job Ready Communication Program",
      "Confident English Speaking",
      "Public Speaking & Removing Stage Fear",
      "GDPI & Extempore Preparation",
      "Social & Professional Interaction",
      "Grooming & Etiquettes",
      "Career Ready Personality Development",
      "Personality Audit & Video Analysis",
      "Voice & Accent Training",
      "Workplace Communication Foundations",
      "Interview Presentation & Anchoring skills",
      "Interactive Role Plays"
    ]
  },
  {
    title: "Job Ready Program",
    badge: "Job Seeker Specialist",
    audience: "Active Job Seekers & Placements Candidates",
    vibe: "Tailored to convert job applicants into elite candidates with high communication clarity and technical presentation readiness.",
    highlights: [
      "Corporate-level English Practice",
      "Scientific Confidence Assessment",
      "Body Language & Posture Enhancement",
      "Comprehensive Personality Audit",
      "Self-Image Analysis & Correction",
      "Rigorous GDPI Mock Sessions",
      "Building Workplace Confidence",
      "Handling Tough HR Interviews Effectively",
      "Account Reconciliation & Business Basics",
      "Corporate Communication standards",
      "Professional Business Correspondence",
      "Stress & Frustration Management Program",
      "LinkedIn & Leadership Profile Optimization",
      "Microsoft Office Practical Workshop",
      "Work Discipline & Time Management",
      "Self-Video Analysis sessions"
    ]
  },
  {
    title: "Working Professional Program",
    badge: "Elevate Your Career",
    audience: "Managers, Team Leads, & Corporate Executives",
    vibe: "Upgrade your executive skills to unlock promotions, command authority, lead high-performance teams, and build a lasting personal brand.",
    highlights: [
      "Business & Executive Communication",
      "Conflict Resolution & Negotiation",
      "Advanced Email & Report Writing",
      "High-Impact Presentation Skills",
      "Leadership & Team Collaboration Dynamics",
      "Productivity & Time Management",
      "International Professional Etiquette",
      "Voice Modulation & Accent Refinement",
      "Strategic Personal Branding",
      "Executive Stress Management",
      "Fostering a Career Growth Mindset"
    ]
  },
  {
    title: "Elite Women Program",
    badge: "Empower & Inspire",
    audience: "Homemakers, Entrepreneurs, & Social Leaders",
    vibe: "Unleash inner potential, master elegant social networking, command respect in social spheres, and build high self-esteem.",
    highlights: [
      "Confidence & Self-Esteem Building",
      "Elite Personality Grooming",
      "Communication & Public Speaking",
      "Social Etiquettes, Manners & Table Manners",
      "Personal Branding & Style Guidance",
      "Situational Conversation Practice",
      "Voice Modulation & Speech Clarity",
      "Accent Neutralization & Vocabulary Boost",
      "Use of Appropriate Words & Phrases",
      "High-Society Social Networking",
      "Dedicated Women Empowerment Session"
    ]
  }
];

export const DIMENSIONS_DATA: DimensionItem[] = [
  {
    num: 1,
    title: "Confidence",
    outcomeTitle: "Fearless Expression",
    outcomeDesc: "Build unshakable self-belief and positive inner dialogue. Speak your mind anywhere, anytime without fear."
  },
  {
    num: 2,
    title: "Communication",
    outcomeTitle: "Fluent & Professional Speaking",
    outcomeDesc: "Express your ideas with precision, clarity, and structural impact. Speak like an inspirational leader."
  },
  {
    num: 3,
    title: "Personality Development",
    outcomeTitle: "Refined Behaviour & Positive Attitude",
    outcomeDesc: "Develop a pleasant disposition, self-control, and emotional intelligence. Build lasting social and professional bonds."
  },
  {
    num: 4,
    title: "Grooming",
    outcomeTitle: "Polished Appearance & Etiquette",
    outcomeDesc: "Carry yourself with absolute elegance and style. Master social decorum and look exceptionally refined."
  },
  {
    num: 5,
    title: "Executive Presence",
    outcomeTitle: "Strong First Impression",
    outcomeDesc: "Command respect and exude positive authority. Make every entrance count and captivate any room you walk into."
  },
  {
    num: 6,
    title: "Personal Branding",
    outcomeTitle: "Memorable Professional Identity",
    outcomeDesc: "Be remembered for the right reasons. Stand out in digital or physical circles with a distinct personal identity."
  },
  {
    num: 7,
    title: "Leadership",
    outcomeTitle: "Influence, Authority & Decision-Making",
    outcomeDesc: "Lead teams, manage conflicts, and make impactful decisions with vision, empathy, and structured integrity."
  }
];

export const DIRECTORS_DATA: Mentor[] = [
  {
    name: "Nidhi Agrawal",
    role: "Co-Founder & Director",
    credential: "MBA, MA Economics & Political Science",
    experience: "25+ Years of Academic & Coaching Excellence",
    bio: "Pioneering transformation coach specializing in executive behavior, high-society etequettes, premium vocabulary grooming, and advanced psychology of learning."
  },
  {
    name: "Manoj Verma",
    role: "Co-Founder & Director",
    credential: "Behavioral Architect & Placement Specialist",
    experience: "25+ Years of Professional Transformation Experience",
    bio: "Expert in stage presence, eliminating public speaking fear, group discussion structures, and converting career seekers into industry-ready leaders."
  },
  {
    name: "Dr. Jyoti Janaswamy",
    role: "Chief Academic Advisor",
    credential: "Ph.D. in Philosophy",
    experience: "Academic Mentor & Personality Advisor",
    bio: "Guiding the institution with deep philosophical insights on subconscious mind reprogramming, self-worth mastery, and ethical leadership development."
  }
];

export const CORE_BENEFITS = [
  { title: "Build Confidence & Self-Belief", desc: "Unlock power of mind to eliminate self-doubt completely." },
  { title: "Learn Life-Changing Habits", desc: "Establish highly-productive rituals of successful leaders." },
  { title: "Overcome Fear, Stress & Negativity", desc: "Scientific methods to control stage fright and performance pressure." },
  { title: "Discover Hidden Talents & Purpose", desc: "Personality assessment to map your future career path." },
  { title: "Ability Building", desc: "Accelerated learning models that turn knowledge into actionable skills." },
  { title: "Personality Audit", desc: "Video-recorded diagnostics with detailed micro-behavior analysis." },
  { title: "Improve Focus, Productivity & Mindset", desc: "Practical techniques to align your subconscious mind for continuous success." }
];

export const EXPERT_SESSIONS = [
  { name: "Beautician Insights", detail: "Skin care, professional makeup, and personal presentation" },
  { name: "Nutritionist Consultancy", detail: "Optimizing energy levels, wellness advice, and grooming from within" },
  { name: "Body Language Expert", detail: "Micro-expression coaching, posture correction, and handshake etiquette" },
  { name: "Table Manners", detail: "Formal fine dining decorum, cutlery guidelines, and corporate lunches" },
  { name: "Psychological Counsellors", detail: "Overcoming imposter syndrome, stress, and communication anxiety" },
  { name: "Power Dressing", detail: "Color psychology, wardrobe capsules, and accessory selection" },
  { name: "Using AI Prompts", detail: "Prompt engineering to draft professional emails, build resumes, and prep for interviews" }
];

export const RAIPUR_CENTERS: RaipurCenter[] = [
  { name: "Devendra Nagar", campus: "Kidzee Campus" },
  { name: "Katora Talab", campus: "Nanhe Dream Campus" },
  { name: "Sunder Nagar", campus: "Gajanan Education Academy" },
  { name: "Shankar Nagar", campus: "Gomti Tower" },
  { name: "Samta Colony", campus: "GE Road" }
];

export const COURSE_DURATIONS = [
  "One Week Intensive",
  "Weekends Only Program (Sat + Sun)",
  "1 Month Accelerator",
  "3 Month Core Transformation",
  "6 Month Professional Diploma",
  "1 Year Leadership Program",
  "2 Year Legacy Mastery Program"
];

export const CLASS_SLOTS = [
  { id: "Slot 1", time: "7:30 AM – 9:00 AM", period: "Early Morning" },
  { id: "Slot 2", time: "9:00 AM – 10:30 AM", period: "Morning Core" },
  { id: "Slot 3", time: "10:30 AM – 12:00 PM", period: "Late Morning" },
  { id: "Slot 4", time: "12:30 PM – 2:00 PM", period: "Afternoon Prime" },
  { id: "Slot 5", time: "3:00 PM – 4:30 PM", period: "Afternoon Standard" },
  { id: "Slot 6", time: "4:30 PM – 6:00 PM", period: "Late Afternoon" },
  { id: "Slot 7", time: "6:30 PM – 8:00 PM", period: "Evening Corporate" },
  { id: "Slot 8", time: "8:00 PM – 9:30 PM", period: "Night Executive" }
];

export const VALUE_PILLARS = [
  {
    title: "Industry-Oriented Training",
    desc: "We teach practical communication and etiquette demanded by top corporate employers today."
  },
  {
    title: "Practical Learning Environment",
    desc: "Learn by doing. Our interactive classes put you on stage daily to break fear immediately."
  },
  {
    title: "Proven Impact on Careers",
    desc: "Build self-belief, scale up career promotions, and present with authority."
  },
  {
    title: "Transforming Students into Leaders",
    desc: "Bridges the gap between technical knowledge and professional presentation."
  },
  {
    title: "Practical. Focused. Results Driven.",
    desc: "No boring theoretical lectures. We target real-world performance with personal audits."
  },
  {
    title: "Build Skills. Build Identity.",
    desc: "A combination of grooming, dressing advice, and speaking clarity defines who you are."
  }
];

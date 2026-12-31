import {
  type LucideIcon,
  FileSearch,
  Link2,
  Wrench,
  MapPin,
  Store,
  Search,
  ClipboardCheck,
  MessageCircleQuestion,
  Sparkles,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  SlidersHorizontal,
  UserRoundPlus,
  CalendarDays,
  Clock,
  GalleryHorizontal,
  Users,
  MessagesSquare,
  ChartNoAxesCombined,
  Infinity as InfinityIcon,
  PanelsTopLeft,
  Smartphone,
  Contact,
  RefreshCw,
  MousePointerClick,
  ChartColumn,
  BadgeIndianRupee,
  Megaphone,
  Star,
  ScanSearch,
  Handshake,
  ClipboardList,
  Compass,
  Palette,
  Type,
  Newspaper,
  Clapperboard,
  Languages,
  Building2,
  BookOpen,
  Package,
  Sun,
  Utensils,
  Film,
  Presentation,
  Mic,
  Shapes,
  Scissors,
  Cable,
  Send,
  FileText,
  UserRound,
  ListFilter,
  Radio,
  Mail,
  Tag,
  Ticket,
  History,
  ChartLine,
  Bot,
  Bell,
  Sprout,
  Mails,
  Database,
  UserRoundCheck,
  Route,
  Workflow,
  FileChartColumn,
  ArrowUpDown,
  Gift,
  BriefcaseBusiness,
  ShoppingBag,
  Guitar,
  Coffee,
  PartyPopper,
  Heart,
  Rocket,
  Binoculars,
  TrendingUp,
  Target,
  Calculator,
} from "lucide-react";
import { catalog } from "./services";
export type HeroVisual =
  | "search"
  | "profile"
  | "laptop"
  | "creator"
  | "creatives"
  | "studio"
  | "chat"
  | "mail"
  | "workflow"
  | "market"
  | "stage"
  | "analytics";
export type OverviewVisual =
  | "rankings"
  | "posts"
  | "ads"
  | "collab"
  | "calendar"
  | "production"
  | "dialog"
  | "delivery"
  | "nurture"
  | "local"
  | "live"
  | "report";
type Detail = {
  hero: HeroVisual;
  preview: OverviewVisual;
  action: string;
  destination?: "packages" | "booking";
  metrics: string;
  combination: string;
  label: string;
  highlight: string;
  heading: string;
  overview: string;
  benefits: string[];
  cta: string;
  related: string[];
  steps: [string, string][];
  questions: [string, string][];
  photo: string;
  offers: Record<string, [LucideIcon, string]>;
};
// Photo filenames are Pexels IDs: https://www.pexels.com/photo/<id>/
const pages: Record<string, Detail> = {
  seo: {
    label: "SEO",
    highlight: "Optimization",
    heading: "Be found for the right searches.",
    overview:
      "We trace the path from a search query to a useful page, then fix the technical and editorial issues that get in the way.",
    benefits: [
      "A prioritized site audit",
      "Pages matched to search intent",
      "Consistent local listings",
    ],
    hero: "search",
    preview: "rankings",
    action: "Request an SEO Audit",
    cta: "Discover how your website can perform better.",
    related: ["content-marketing", "performance-marketing", "strategy-analytics"],
    steps: [
      ["Audit", "Check crawling and index coverage."],
      ["Research", "Group queries by customer need."],
      ["Mapping", "Choose a destination for each topic."],
      ["Updates", "Fix page content and technical issues."],
      ["Review", "Track rankings, clicks and enquiries."],
    ],
    questions: [
      [
        "When will rankings change?",
        "Search engines need time to revisit updated pages. Competition and site history affect timing, so we review trends over several months.",
      ],
      [
        "Can we focus on one city?",
        "Yes. We can start with a local profile, location pages and searches specific to your service area.",
      ],
    ],
    photo: "/services/270637.webp",
    metrics: "search impressions, organic visits and enquiries",
    combination:
      "Yes. Content writers can turn keyword gaps into page briefs while our technical team fixes crawling issues.",
    offers: {
      "On-Page SEO": [
        FileSearch,
        "Align headings, titles and links with the question each page answers.",
      ],
      "Off-Page SEO & Link Building": [
        Link2,
        "Find relevant publications that could reference your expertise.",
      ],
      "Technical SEO": [Wrench, "Resolve crawl errors, slow loads and indexing barriers."],
      "Local SEO": [MapPin, "Connect nearby searches to accurate location pages."],
      "Google Business Profile Management": [
        Store,
        "Keep hours, services and photos current across Maps and Search.",
      ],
      "Keyword Research & Optimization": [
        Search,
        "Group search terms by intent and assign them to pages.",
      ],
      "SEO Audits": [ClipboardCheck, "Prioritize fixes by impact and effort after a site review."],
      "Answer Engine Optimization (AEO)": [
        MessageCircleQuestion,
        "Structure concise answers to common customer questions.",
      ],
      "Generative Engine Optimization (GEO)": [
        Sparkles,
        "Make facts and sources clear for AI search systems.",
      ],
    },
  },
  "social-media": {
    label: "Social Media",
    highlight: "Marketing",
    heading: "Give people a reason to follow.",
    overview:
      "We combine a publishing calendar with daily conversation management so the people who respond to your posts hear back from your team.",
    benefits: [
      "A consistent publishing rhythm",
      "A shared approval calendar",
      "Clear ownership of replies",
    ],
    hero: "profile",
    preview: "posts",
    action: "Explore Social Media Packages",
    destination: "packages",
    cta: "Let?s grow your social media presence.",
    related: ["content-marketing", "influencer-marketing", "photography-video"],
    steps: [
      ["Listening", "Review recent posts and replies."],
      ["Channels", "Choose where your audience participates."],
      ["Planning", "Set themes and publishing dates."],
      ["Publishing", "Share approved work and answer questions."],
      ["Learning", "Compare saves, replies and visits."],
    ],
    questions: [
      [
        "Do we need every social platform?",
        "No. Start with the channels your customers already use and a schedule your team can support.",
      ],
      [
        "Can we approve posts before they go live?",
        "Yes. We can share draft copy and artwork in the calendar and schedule posts after approval.",
      ],
    ],
    photo: "/services/5082579.webp",
    metrics: "reach, saves, replies and website visits",
    combination:
      "Yes. A photography session can supply the images and video for a month of scheduled posts.",
    offers: {
      "Instagram Management": [
        Instagram,
        "Plan reels, stories and feed posts around a consistent visual style.",
      ],
      "Facebook Management": [
        Facebook,
        "Share updates and manage conversations on your business page.",
      ],
      "LinkedIn Management": [Linkedin, "Turn team insights into useful posts for industry peers."],
      "YouTube Channel Management & Optimization": [
        Youtube,
        "Organize playlists, titles and thumbnails to help viewers find videos.",
      ],
      "Social Media Optimization (SMO)": [
        SlidersHorizontal,
        "Refine bios, keywords and links for easier discovery.",
      ],
      "Social Media Profile Setup": [
        UserRoundPlus,
        "Set up handles, brand artwork and account permissions.",
      ],
      "Content Calendar Planning": [
        CalendarDays,
        "Map launches and regular posts to a shared calendar.",
      ],
      "Post Scheduling & Publishing": [
        Clock,
        "Queue approved posts for each channel’s active hours.",
      ],
      "Stories & Carousel Management": [
        GalleryHorizontal,
        "Sequence slides and stories around a single idea.",
      ],
      "Community & Engagement Management": [
        Users,
        "Start discussions and bring recurring feedback to your team.",
      ],
      "Comment & Direct Message Management": [
        MessagesSquare,
        "Answer routine questions and route sensitive messages privately.",
      ],
      "Social Media Performance Reporting": [
        ChartNoAxesCombined,
        "Compare saves, replies and clicks across formats.",
      ],
    },
  },
  "performance-marketing": {
    label: "Performance Marketing",
    highlight: "Marketing",
    heading: "Make every ad count.",
    overview:
      "We plan, launch and refine campaigns around your goals, from the first click to a qualified lead. Sales feedback helps us decide where to spend next.",
    benefits: ["Audience research", "Budget planning", "Conversion tracking"],
    hero: "laptop",
    preview: "ads",
    action: "Start a Campaign",
    cta: "Ready to launch your next campaign?",
    related: ["seo", "social-media", "marketing-automation"],
    steps: [
      ["Discovery", "Define a qualified lead with your team."],
      ["Research", "Compare search demand and audiences."],
      ["Strategy", "Choose channels, budgets and offers."],
      ["Launch", "Test tracking and publish ads."],
      ["Optimization", "Shift spend toward qualified enquiries."],
    ],
    questions: [
      [
        "How soon can we assess performance?",
        "Clicks can appear soon after launch. We wait for enough conversions and sales feedback before judging lead quality.",
      ],
      [
        "What budget should we start with?",
        "The starting budget depends on auction costs, your market and the value of a lead. We scope a test before committing spend.",
      ],
    ],
    photo: "/services/3184325.webp",
    metrics: "cost per qualified lead, conversions and sales feedback",
    combination:
      "Yes. Pair ads with landing page copy and automated follow-ups so leads get a timely response.",
    offers: {
      "Google Ads": [Search, "Reach people searching for your products and services."],
      "Meta Ads (Facebook & Instagram)": [
        InfinityIcon,
        "Test visual ads across Facebook and Instagram audiences.",
      ],
      "YouTube Ads": [Youtube, "Match video openings and placements to viewer interests."],
      "LinkedIn Ads": [Linkedin, "Reach decision makers by role, company and industry."],
      "Display Advertising": [
        PanelsTopLeft,
        "Place banners on relevant sites and review placement quality.",
      ],
      "Mobile App Advertising": [
        Smartphone,
        "Promote installs and measure meaningful actions inside your app.",
      ],
      "Lead Generation Campaigns": [
        Contact,
        "Design lead forms that capture the details sales teams need.",
      ],
      "Remarketing & Retargeting": [
        RefreshCw,
        "Reconnect with past visitors using offers tied to their interests.",
      ],
      "Conversion Rate Optimization (CRO)": [
        MousePointerClick,
        "Test page layouts and forms to reduce abandoned enquiries.",
      ],
      "Ad Campaign Optimization": [
        SlidersHorizontal,
        "Adjust bids, placements and creative as results come in.",
      ],
      "Conversion Tracking": [
        ChartColumn,
        "Connect ad clicks to calls, purchases and submitted forms.",
      ],
      "Cost Per Lead Optimization": [
        BadgeIndianRupee,
        "Compare acquisition costs against the quality of each lead.",
      ],
    },
  },
  "influencer-marketing": {
    label: "Influencer Marketing",
    highlight: "Creator",
    heading: "Find the voices your audience trusts.",
    overview:
      "We look beyond follower counts to see who participates in a creator’s conversations and whether your product fits naturally into their work.",
    benefits: [
      "Shortlists based on audience fit",
      "Agreed publishing and usage rights",
      "A review of each collaboration",
    ],
    hero: "creator",
    preview: "collab",
    action: "Plan a Collaboration",
    cta: "Let’s find your next creator partner.",
    related: ["social-media", "photography-video", "content-marketing"],
    steps: [
      ["Brief", "Define the audience and desired response."],
      ["Selection", "Review creators and audience overlap."],
      ["Agreement", "Confirm fees, formats and usage."],
      ["Production", "Check drafts and sponsorship disclosures."],
      ["Review", "Compare reactions and referral activity."],
    ],
    questions: [
      [
        "How do you shortlist creators?",
        "We review audience location, topic fit, comment quality and earlier sponsored posts alongside reach.",
      ],
      [
        "Can we reuse creator videos in ads?",
        "Only when the agreement covers paid use. We confirm platforms and duration before launch.",
      ],
    ],
    photo: "/services/6954220.webp",
    metrics: "referral visits, code usage and engagement quality",
    combination:
      "Yes. We can coordinate creator releases with social posts and paid promotion where rights permit.",
    offers: {
      "Nano Influencer Marketing": [
        MapPin,
        "Find local voices with close ties to a small community.",
      ],
      "Micro Influencer Marketing": [
        Users,
        "Match specialist creators to a specific customer interest.",
      ],
      "Macro Influencer Marketing": [
        Megaphone,
        "Plan broad launches with established creators and large audiences.",
      ],
      "Celebrity Endorsements": [
        Star,
        "Coordinate talent outreach, usage rights and approval terms.",
      ],
      "Influencer Discovery & Selection": [
        ScanSearch,
        "Review audience fit, engagement patterns and past partnerships.",
      ],
      "Creator Collaborations": [
        Handshake,
        "Shape a brief that leaves room for the creator’s own voice.",
      ],
      "Influencer Campaign Management": [
        ClipboardList,
        "Track drafts, disclosures, posting dates and live links.",
      ],
    },
  },
  "content-marketing": {
    label: "Content Marketing",
    highlight: "Marketing",
    heading: "Answer the questions buyers ask.",
    overview:
      "We turn sales conversations and product knowledge into articles, visuals and scripts that help customers compare options and make decisions.",
    benefits: [
      "An editorial plan tied to customer needs",
      "Consistent language across channels",
      "Reusable creative assets",
    ],
    hero: "creatives",
    preview: "calendar",
    action: "Discuss Your Content Strategy",
    cta: "Let’s shape your next story.",
    related: ["seo", "social-media", "photography-video"],
    steps: [
      ["Interviews", "Collect questions from sales and support."],
      ["Planning", "Pick topics and suitable formats."],
      ["Drafting", "Develop copy and visual concepts."],
      ["Editing", "Validate claims and refine the voice."],
      ["Distribution", "Publish and review reader actions."],
    ],
    questions: [
      [
        "Can you work with our existing brand voice?",
        "Yes. We use your style guide and sample content to agree on tone before drafting.",
      ],
      [
        "Can one article become several posts?",
        "Yes. We can turn key points into a carousel, a short script and a newsletter with links back to the article.",
      ],
    ],
    photo: "/services/4348404.webp",
    metrics: "reading time, search visits and calls to action",
    combination:
      "Yes. Search research can inform article topics, and a video team can turn scripts into demonstrations.",
    offers: {
      "Content Strategy & Planning": [
        Compass,
        "Choose themes and formats for each stage of a buying decision.",
      ],
      "Social Media Creative Design": [
        Palette,
        "Create a visual system for posts across social platforms.",
      ],
      "Static Posts & Carousel Design": [
        GalleryHorizontal,
        "Explain a product in one graphic or a swipeable sequence.",
      ],
      "Caption Writing": [Type, "Pair a strong opening with a clear next step for readers."],
      "Blog & Article Writing": [
        Newspaper,
        "Answer detailed customer questions with researched articles.",
      ],
      "Website Content Writing": [
        PanelsTopLeft,
        "Guide visitors from the homepage to a relevant enquiry.",
      ],
      "SEO Copywriting": [Search, "Write useful pages around how customers search for solutions."],
      "Advertisement Copywriting": [
        Megaphone,
        "Test headlines and offers suited to each ad placement.",
      ],
      "Video Scriptwriting": [
        Clapperboard,
        "Plan hooks, scenes and dialogue before filming begins.",
      ],
      "Regional Language Content Creation": [
        Languages,
        "Adapt tone and examples for regional audiences.",
      ],
      "Brand-Generated Content (BGC)": [
        Building2,
        "Turn internal expertise into original stories from your brand.",
      ],
      "Brochure & Marketing Collateral Creation": [
        BookOpen,
        "Prepare print and digital material for sales conversations.",
      ],
    },
  },
  "photography-video": {
    label: "Photography & Video",
    highlight: "Video",
    heading: "Show the details that matter.",
    overview:
      "We plan each shot around its final use, from a product close-up on a store page to a vertical demonstration on social media.",
    benefits: [
      "A shot list agreed before filming",
      "Lighting and direction on set",
      "Edited files sized for each channel",
    ],
    hero: "studio",
    preview: "production",
    action: "Book a Shoot",
    cta: "Let’s plan your shoot.",
    related: ["content-marketing", "social-media", "influencer-marketing"],
    steps: [
      ["Brief", "Confirm formats and intended placements."],
      ["Planning", "Plan scenes, talent and locations."],
      ["Shoot", "Direct the action and record sound."],
      ["Editing", "Select takes and finish colour and audio."],
      ["Delivery", "Check crops and export final files."],
    ],
    questions: [
      [
        "What should we prepare for a shoot?",
        "Share product samples, location access and any mandatory shots. We use these to plan equipment and timings.",
      ],
      [
        "Can you deliver vertical and landscape video?",
        "Yes. We plan framing for both before recording and agree on the exports in the brief.",
      ],
    ],
    photo: "/services/3379934.webp",
    metrics: "video completion, product clicks and audience feedback where available",
    combination:
      "Yes. We can plan a shoot around the exact formats your paid ads and social calendar need.",
    offers: {
      "Product Photography": [Package, "Show the shape, finish and scale of each product."],
      "Lifestyle Photography": [Sun, "Photograph products in the places people use them."],
      "Food & Beverage Photography": [
        Utensils,
        "Style dishes and drinks for menus and ordering apps.",
      ],
      "Corporate Photography": [
        Building2,
        "Capture team portraits and workspaces for company profiles.",
      ],
      "Event Photography & Videography": [
        CalendarDays,
        "Document speakers, guests and highlights from live events.",
      ],
      "Commercial Video Production": [
        Clapperboard,
        "Direct scripted ads for a specific offer and audience.",
      ],
      "Reels & Short-Form Video Production": [
        Smartphone,
        "Frame vertical scenes for mobile viewing and quick cuts.",
      ],
      "Corporate Films": [Film, "Tell the company story through interviews and workplace footage."],
      "Explainer Videos": [Presentation, "Demonstrate a process in short, easy-to-follow scenes."],
      "Vox Pop Videos": [Mic, "Gather candid public opinions through on-location interviews."],
      "AI-Generated Videos": [
        Sparkles,
        "Develop synthetic scenes from approved concepts and references.",
      ],
      "Animation & Motion Graphics": [Shapes, "Animate brand elements, diagrams and transitions."],
      "Video Editing & Post-Production": [
        Scissors,
        "Cut footage, balance audio and grade colour for delivery.",
      ],
    },
  },
  "whatsapp-marketing": {
    label: "WhatsApp Marketing",
    highlight: "Marketing",
    heading: "Turn a message into a conversation.",
    overview:
      "With Trizen Dialog, customers can reply to an offer, choose a service or request a callback without leaving the conversation.",
    benefits: [
      "Permission-based contact lists",
      "Interactive replies and buttons",
      "Delivery and response reporting",
    ],
    hero: "chat",
    preview: "dialog",
    action: "Request a Demo",
    cta: "See Trizen Dialog in action.",
    related: ["marketing-automation", "email-sms", "performance-marketing"],
    steps: [
      ["Setup", "Connect the business account to Dialog."],
      ["Audience", "Check opt-ins and segment contacts."],
      ["Templates", "Draft messages and submit for approval."],
      ["Broadcast", "Test links and schedule delivery."],
      ["Follow-up", "Route replies and review read activity."],
    ],
    questions: [
      [
        "Can we use an existing contact list?",
        "We check which contacts opted in to WhatsApp updates and exclude anyone who opted out.",
      ],
      [
        "Who handles replies after a broadcast?",
        "We agree on routing before launch. Routine questions can use automated replies and other chats go to a named team.",
      ],
    ],
    photo: "/services/4132538.webp",
    metrics: "delivery rates, replies and qualified conversations",
    combination:
      "Yes. Connect chat replies to CRM workflows so sales teams can follow up on requests.",
    offers: {
      "WhatsApp Business API Integration": [
        Cable,
        "Connect your business number to Trizen Dialog.",
      ],
      "Bulk WhatsApp Campaigns": [Send, "Send relevant updates to groups of opted-in customers."],
      "WhatsApp Template Creation": [
        FileText,
        "Prepare reusable messages for review and approval.",
      ],
      "Personalized Messaging": [
        UserRound,
        "Tailor greetings and recommendations to customer history.",
      ],
      "Customer Contact Segmentation": [
        ListFilter,
        "Group contacts by interests, language and recent activity.",
      ],
      "Interactive Button Campaigns": [
        MousePointerClick,
        "Let customers choose an option or request a callback.",
      ],
      "WhatsApp Broadcast Management": [
        Radio,
        "Schedule broadcasts and manage audience exclusions.",
      ],
      "Customer Response Tracking": [
        MessagesSquare,
        "Track replies and flag conversations that need a person.",
      ],
      "Campaign Delivery & Read Analytics": [
        ChartColumn,
        "Compare delivery and read activity across sends.",
      ],
    },
  },
  "email-sms": {
    label: "Email & SMS",
    highlight: "Marketing",
    heading: "Choose the right time to get in touch.",
    overview:
      "Email gives you room to explain an offer. SMS can deliver a timely reminder. We coordinate both so subscribers receive relevant updates without repeated prompts.",
    benefits: [
      "Audience-specific messaging",
      "Mobile-friendly email layouts",
      "Coordinated send schedules",
    ],
    hero: "mail",
    preview: "delivery",
    action: "Start a Campaign",
    cta: "Let’s plan your next send.",
    related: ["whatsapp-marketing", "marketing-automation", "content-marketing"],
    steps: [
      ["List review", "Check preferences and inactive contacts."],
      ["Grouping", "Group readers by interests and activity."],
      ["Writing", "Prepare email copy and concise texts."],
      ["Testing", "Check links and mobile rendering."],
      ["Reporting", "Review clicks, replies and opt-outs."],
    ],
    questions: [
      [
        "When should we choose SMS over email?",
        "Use SMS for a short, timely reminder. Email suits detailed updates, product comparisons and newsletters.",
      ],
      [
        "Can you bring inactive customers back into a campaign?",
        "We can test a separate re-engagement message for opted-in subscribers and suppress unresponsive contacts.",
      ],
    ],
    photo: "/services/5053740.webp",
    metrics: "deliveries, link clicks and opt-outs",
    combination:
      "Yes. A signup can trigger a welcome email and a later SMS reminder for subscribers who chose both.",
    offers: {
      "Bulk Email Campaigns": [Mail, "Coordinate large sends with list checks and scheduling."],
      "Promotional Email Marketing": [
        Tag,
        "Explain an offer and lead readers to the right product.",
      ],
      "Newsletter Marketing": [Newspaper, "Build a regular digest of news, tips and launches."],
      "Email Template Design": [PanelsTopLeft, "Design responsive layouts with reusable sections."],
      "Personalized Email Campaigns": [
        UserRound,
        "Adapt subject lines and content to subscriber preferences.",
      ],
      "Bulk SMS Campaigns": [Smartphone, "Deliver concise updates to opted-in mobile lists."],
      "Promotional SMS Marketing": [
        Ticket,
        "Send time-sensitive offers with a trackable redemption link.",
      ],
      "Customer Re-engagement Campaigns": [
        History,
        "Invite inactive subscribers back with a relevant update.",
      ],
      "Email & SMS Performance Tracking": [
        ChartLine,
        "Compare clicks, delivery and responses across both channels.",
      ],
    },
  },
  "marketing-automation": {
    label: "Marketing Automation",
    highlight: "Automation",
    heading: "Keep every follow-up on track.",
    overview:
      "We map what happens after an enquiry and connect forms, messages and sales records so each lead has an owner and a clear next step.",
    benefits: [
      "Fewer manual handoffs",
      "Reminders based on customer actions",
      "Shared lead history in your CRM",
    ],
    hero: "workflow",
    preview: "nurture",
    action: "Request a Demo",
    cta: "Let’s automate your first workflow.",
    related: ["whatsapp-marketing", "email-sms", "strategy-analytics"],
    steps: [
      ["Mapping", "Trace a lead from form to sale."],
      ["Rules", "Define triggers and stopping conditions."],
      ["Integration", "Connect forms, channels and records."],
      ["Testing", "Simulate opt-outs and duplicate entries."],
      ["Monitoring", "Check failed actions and handoff times."],
    ],
    questions: [
      [
        "Can we keep our current CRM?",
        "We review available integrations and data access first. Where supported, we connect the workflow to your existing records.",
      ],
      [
        "Can a person take over a conversation?",
        "Yes. A reply or escalation rule can pause automated messages and assign the conversation to your team.",
      ],
    ],
    photo: "/services/1181675.webp",
    metrics: "handoff times, completed workflows and lead progression",
    combination:
      "Yes. Connect a lead campaign to CRM assignment and an email sequence that pauses after a reply.",
    offers: {
      "WhatsApp Chatbot Automation": [
        Bot,
        "Answer common questions and hand exceptions to a teammate.",
      ],
      "Automated Customer Follow-ups": [
        Bell,
        "Trigger reminders when a customer misses a next step.",
      ],
      "Lead Nurturing Automation": [
        Sprout,
        "Share useful guidance as prospects move toward a decision.",
      ],
      "Email Drip Campaigns": [Mails, "Space a sequence of emails around a signup or purchase."],
      "CRM Integration": [Database, "Sync contacts, consent and deal stages with your CRM."],
      "Automated Lead Assignment": [
        UserRoundCheck,
        "Route new enquiries by territory or sales capacity.",
      ],
      "Customer Journey Automation": [
        Route,
        "Branch messages according to actions customers have taken.",
      ],
      "AI-Powered Content Automation": [
        Sparkles,
        "Prepare first drafts for editorial review using brand guidance.",
      ],
      "Automated Campaign Workflows": [
        Workflow,
        "Coordinate campaign tasks, approvals and scheduled sends.",
      ],
      "Automated Marketing Reports": [
        FileChartColumn,
        "Deliver recurring summaries from connected reporting tools.",
      ],
    },
  },
  "community-marketing": {
    label: "Apartment Marketing",
    highlight: "Marketing",
    heading: "Meet customers close to home.",
    overview:
      "We match local offers to residential communities, offices and retail spaces, planning each placement around foot traffic and venue permissions.",
    benefits: [
      "Neighbourhood-level site selection",
      "On-site sampling and demonstrations",
      "Enquiries traced to each location",
    ],
    hero: "market",
    preview: "local",
    action: "Plan a Local Campaign",
    cta: "Let’s choose your next neighbourhood.",
    related: ["performance-marketing", "whatsapp-marketing", "band-explorers"],
    steps: [
      ["Mapping", "Shortlist sites within your service area."],
      ["Permissions", "Confirm venue rules and available dates."],
      ["Design", "Adapt signage to the space."],
      ["Activation", "Run the stall or install the creative."],
      ["Review", "Compare scans and local enquiries."],
    ],
    questions: [
      [
        "How do you select apartment communities?",
        "We compare service radius, resident profile, access and the kinds of placements each venue allows.",
      ],
      [
        "Can residents try our product on site?",
        "Yes, subject to venue permission. We plan sampling space, staffing and a way to collect feedback.",
      ],
    ],
    photo: "/services/439391.webp",
    metrics: "footfall, QR scans and location-specific enquiries",
    combination:
      "Yes. Pair a residential stall with local ads and opt-in WhatsApp follow-ups after the visit.",
    offers: {
      "Apartment & Gated Community Advertising": [
        Building2,
        "Choose residential sites that match your customer base.",
      ],
      "Residential Society Branding": [
        PanelsTopLeft,
        "Adapt signage to shared spaces and society guidelines.",
      ],
      "Apartment Notice Board Advertising": [
        ClipboardList,
        "Place readable offers where residents check updates.",
      ],
      "Lift & Lobby Advertising": [
        ArrowUpDown,
        "Design short messages for high-traffic waiting areas.",
      ],
      "Community Product Sampling": [Gift, "Invite residents to try samples and share feedback."],
      "Apartment Stall Promotions": [Store, "Set up a staffed stand for demos and enquiries."],
      "Corporate & Office Promotions": [
        BriefcaseBusiness,
        "Bring product trials to workplaces during agreed time slots.",
      ],
      "Mall & Retail Promotions": [
        ShoppingBag,
        "Plan in-store demonstrations around shopper traffic.",
      ],
      "Hyperlocal Marketing": [
        MapPin,
        "Coordinate neighbourhood placements with nearby digital ads.",
      ],
    },
  },
  "band-explorers": {
    label: "Band Explorers",
    highlight: "Band Explorers",
    heading: "Set the mood with live music.",
    overview:
      "We shape the set around the audience and the room, from a quiet café performance to a full band for a launch or celebration.",
    benefits: [
      "A set list shaped around your event",
      "Stage and sound coordination",
      "Cues timed to your running order",
    ],
    hero: "stage",
    preview: "live",
    action: "Book a Performance",
    destination: "booking",
    cta: "Let’s plan your live set.",
    related: ["community-marketing", "photography-video", "influencer-marketing"],
    steps: [
      ["Event brief", "Confirm date, venue and audience."],
      ["Line-up", "Choose the performers and set length."],
      ["Repertoire", "Agree on genres and special requests."],
      ["Soundcheck", "Test equipment and stage cues."],
      ["Show", "Coordinate the set with the host."],
    ],
    questions: [
      [
        "Can we request specific songs?",
        "Share requests early so the performers can confirm repertoire and rehearsal time.",
      ],
      [
        "What does the venue need to provide?",
        "We check stage space, power, sound equipment and access times, then agree who supplies any missing equipment.",
      ],
    ],
    photo: "/services/164879.webp",
    metrics: "attendance, audience feedback and event enquiries",
    combination:
      "Yes. We can coordinate event photography or an approved highlight reel alongside the live performance.",
    offers: {
      "Live Band Performances": [Guitar, "Build a live set around your audience and venue."],
      "Corporate Music Events": [
        BriefcaseBusiness,
        "Fit music around presentations, awards and networking.",
      ],
      "Restaurant & Café Live Music": [
        Coffee,
        "Choose an acoustic or amplified set for the dining space.",
      ],
      "Apartment & Community Music Events": [
        Building2,
        "Plan resident gatherings around community timings and sound limits.",
      ],
      "Private Party Performances": [
        PartyPopper,
        "Work favourite tracks into a personal party set.",
      ],
      "Wedding & Celebration Performances": [
        Heart,
        "Match entrances, ceremonies and celebrations with live music.",
      ],
      "Live Music for Product Launches": [Rocket, "Time a performance to the product reveal."],
      "Musical Brand Promotions": [Mic, "Introduce brand themes through a live musical moment."],
      "Concerts & Live Music Shows": [
        Ticket,
        "Coordinate stage cues and running order for a public show.",
      ],
      "Music-Based Promotional Campaigns": [
        Radio,
        "Extend a live activation into short promotional clips.",
      ],
    },
  },
  "strategy-analytics": {
    label: "Strategy & Analytics",
    highlight: "Analytics",
    heading: "Know where to invest next.",
    overview:
      "We connect campaign reports to sales data and customer research so your team can see which channels deserve a larger test and which need attention.",
    benefits: [
      "Shared definitions for key metrics",
      "Comparable channel reports",
      "Priorities for the next planning cycle",
    ],
    hero: "analytics",
    preview: "report",
    action: "Book a Consultation",
    cta: "Let’s review your marketing strategy.",
    related: ["performance-marketing", "seo", "marketing-automation"],
    steps: [
      ["Objectives", "Choose the decisions the report must support."],
      ["Research", "Review competitors and customer behaviour."],
      ["Tracking", "Validate data sources and tracking."],
      ["Analysis", "Compare spend and outcomes by channel."],
      ["Planning", "Agree on budget changes and experiments."],
    ],
    questions: [
      [
        "What if our tracking is incomplete?",
        "We identify gaps first, separate measured results from estimates and set a baseline for future reporting.",
      ],
      [
        "Can you compare online and offline campaigns?",
        "Yes, where a shared identifier such as a campaign code or CRM source connects enquiries to the original activity.",
      ],
    ],
    photo: "/services/6476589.webp",
    metrics: "agreed KPIs, channel costs and attributable revenue",
    combination:
      "Yes. A channel review can guide paid campaign tests or changes to your search strategy.",
    offers: {
      "360° Marketing Strategy": [
        Compass,
        "Connect digital, local and events activity in one plan.",
      ],
      "Market Research": [Search, "Assess category trends, demand and purchasing habits."],
      "Competitor Analysis": [
        Binoculars,
        "Compare competitor offers, positioning and channel choices.",
      ],
      "Target Audience Research": [
        Users,
        "Identify who buys, what matters and where they research.",
      ],
      "Customer Persona Development": [
        Contact,
        "Turn interview patterns into practical buyer profiles.",
      ],
      "Marketing Funnel Strategy": [
        ListFilter,
        "Locate gaps between discovery, enquiry and purchase.",
      ],
      "Business Growth Strategy": [
        TrendingUp,
        "Prioritize growth opportunities by cost and available capacity.",
      ],
      "Google Analytics Integration": [
        Cable,
        "Configure analytics events and check that they fire correctly.",
      ],
      "Marketing KPI Tracking": [
        Target,
        "Define success measures, owners and reporting intervals.",
      ],
      "Cross-Channel Performance Analysis": [
        ChartColumn,
        "Compare channels using consistent dates and attribution rules.",
      ],
      "Return on Investment (ROI) Analysis": [
        Calculator,
        "Relate spend to attributable revenue and margin.",
      ],
      "Monthly Marketing Performance Reviews": [
        CalendarDays,
        "Review changes with your team and agree on the next tests.",
      ],
    },
  },
};
export const serviceDetails = catalog.map((service) => {
  const page = pages[service.slug];
  if (!page) throw new Error("Missing service page: " + service.slug);
  const offers = service.details.map((title) => {
    const offer = page.offers[title];
    if (!offer) throw new Error("Missing offer: " + title);
    const [Icon, copy] = offer;
    return { title, Icon, copy };
  });
  return { ...service, ...page, offers, secondary: "Explore Features" };
});
export type Service = (typeof serviceDetails)[number];

import { useState } from "react";
import {
  ArrowDown,
  BadgeCheck,
  CalendarDays,
  CheckCheck,
  ChevronLeft,
  Database,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Send,
  UserPlus,
  Video,
  X,
} from "lucide-react";
import type { Service } from "@/data/service-details";
import { portfolioPosts } from "@/data/portfolio";
import "./service-visuals.css";

type Props = { service: Service };
function Photo({ file, alt, hero = false }: { file: string; alt: string; hero?: boolean }) {
  return (
    <img
      src={file.startsWith("/") ? file : "/services/" + file + ".webp"}
      alt={alt}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
    />
  );
}
function SearchResult() {
  return (
    <div className="sv-search sv-window">
      <div className="sv-google">
        G<span>o</span>
        <b>o</b>g<i>l</i>
        <span>e</span>
      </div>
      <div className="sv-query">
        cafés near me <X />
        <Search />
      </div>
      <div className="sv-filters">
        <strong>All</strong> Maps Images Videos News
      </div>
      <div className="sv-listing">
        <Globe />
        The Urban Table <small>urbantable.example</small>
        <strong>The Urban Table | Café in Hyderabad</strong>Explore our brunch menu, fresh coffee
        and seasonal specials. Reserve a table in Jubilee Hills.
      </div>
      <div className="sv-result">Best cafés in Jubilee Hills</div>
    </div>
  );
}
function Chat() {
  const [time, pick] = useState("");
  return (
    <div className="sv-chat">
      <div className="sv-phone">
        <div className="sv-status">
          9:41 <i /> ▮▮▮ ◼
        </div>
        <div className="sv-person">
          <ChevronLeft />
          <span>L</span>
          <div>
            Luma Salon <BadgeCheck />
            <small>Business account</small>
          </div>
          <Video />
          <Phone />
        </div>
        <div className="sv-chat-body">
          <small>Today</small>
          <div>
            Hi! Ready for your next haircut ? Choose a time for tomorrow.<small>9:40 AM</small>
          </div>
          {["10:30 AM", "2:00 PM", "5:30 PM"].map((t) => (
            <button key={t} type="button" aria-pressed={time === t} onClick={() => pick(t)}>
              <CalendarDays />
              {t}
            </button>
          ))}
          <div aria-live="polite" className="sv-reply">
            {time ? "I’d like " + time : "I’d like a haircut"} <CheckCheck />
          </div>
          {time && <div>Thanks! We’ll check that slot.</div>}
        </div>
        <div className="sv-compose">
          Message <Send />
        </div>
      </div>
      <div className="sv-float">
        <MessageCircle />
        WhatsApp Business<small>Appointment demo</small>
      </div>
    </div>
  );
}
const charts = {
  laptop: [
    "Campaign overview",
    "Ad spend",
    "₹24,800",
    "Conversions",
    "186",
    "Cost per lead",
    "₹133",
    "Daily conversions",
  ],
  rankings: [
    "Organic search",
    "Organic visits",
    "8,420",
    "Top 10 keywords",
    "38",
    "Average rank",
    "6.4",
    "Traffic from search",
  ],
  analytics: [
    "Marketing overview",
    "Visitors",
    "24,816",
    "Leads",
    "1,204",
    "Conversion",
    "4.85%",
    "Traffic by week",
  ],
  report: [
    "Channel report",
    "Search",
    "46%",
    "Social",
    "32%",
    "Referral",
    "22%",
    "Share of visits",
  ],
  delivery: [
    "Campaign report",
    "Sent",
    "12,000",
    "Delivered",
    "11,820",
    "Clicks",
    "824",
    "Clicks by send",
  ],
  ads: [
    "Ad performance",
    "Clicks",
    "2,431",
    "Enquiries",
    "152",
    "Cost per lead",
    "₹96",
    "Enquiries by day",
  ],
  dialog: ["Trizen Dialog", "Sent", "100", "Delivered", "98", "Read", "75", "Campaign delivery"],
} as const;
function Dashboard({ kind }: { kind: keyof typeof charts }) {
  const [title, a, av, b, bv, c, cv, caption] = charts[kind];
  return (
    <div className={"sv-dash sv-window sv-" + kind}>
      <div className="sv-title">
        <span>{title}</span>
        <small>Demo data</small>
      </div>
      {kind === "laptop" && (
        <div className="sv-platforms">
          <b>Google Ads</b>
          <strong>∞ Meta Ads</strong>
        </div>
      )}
      <div className="sv-stats">
        {[
          [a, av],
          [b, bv],
          [c, cv],
        ].map(([key, value]) => (
          <div key={key}>
            {key}
            <b>{value}</b>
          </div>
        ))}
      </div>
      <div className="sv-graph">
        <b>{caption}</b>
        {kind === "dialog" ? (
          <div className="sv-progress">
            <div />
            <p>Read 75 | Delivered only 23 | Failed 2</p>
          </div>
        ) : kind === "report" ? (
          <div className="sv-progress">
            <div />
            <p>Search brought in the most visits. Compare enquiries next.</p>
          </div>
        ) : kind === "rankings" || kind === "analytics" ? (
          <svg viewBox="0 0 440 86" aria-hidden="true">
            <path
              fill="#e5edff"
              d="M0 77L40 55 76 64 122 40 167 51 207 35 251 42 290 18 338 31 386 12 413 19 440 4V86H0Z"
            />
            <path
              fill="none"
              stroke="#254bee"
              strokeWidth="3"
              d="M0 77L40 55 76 64 122 40 167 51 207 35 251 42 290 18 338 31 386 12 413 19 440 4"
            />
          </svg>
        ) : (
          <div className="sv-bars">
            {(kind === "delivery"
              ? [58, 80, 43, 62, 39, 80, 70, 52, 67, 48]
              : [32, 54, 42, 68, 52, 75, 63, 82, 66, 95, 74, 89]
            ).map((n, i) => (
              <i key={i} style={{ height: n + "%" }} />
            ))}
          </div>
        )}
      </div>
      {kind === "rankings" && (
        <div className="sv-row">
          cafés in Jubilee Hills <b>Position 3</b>
        </div>
      )}
      {kind === "dialog" && (
        <div className="sv-row">
          Appointment reminders <b>Broadcast report</b>
        </div>
      )}
      {kind === "ads" && (
        <div className="sv-row">
          <Photo file="clean" alt="Home cleaning creative" /> Home cleaning • Local campaign
        </div>
      )}
    </div>
  );
}
function Flow({ detail = false }) {
  const steps = detail
    ? [
        "New enquiry received",
        "Assign to sales",
        "Send welcome message",
        "Email service guide",
        "Review after 2 days",
      ]
    : ["Lead form", "Add to CRM", "WhatsApp", "Email", "Follow-up"];
  return (
    <div className={"sv-flow " + (detail ? "sv-detail" : "")}>
      {detail && <b>Example follow-up sequence</b>}
      {[UserPlus, Database, MessageCircle, Mail, CalendarDays].map((Icon, i) => (
        <div key={i}>
          <Icon />
          {steps[i]}
          {i !== 4 && <ArrowDown />}
        </div>
      ))}
    </div>
  );
}
function CreativeStack({ files, hero = false }: { files: string[]; hero?: boolean }) {
  return (
    <div className="sv-stack">
      {files.map((f) => (
        <Photo key={f} file={f} alt="" hero={hero} />
      ))}
    </div>
  );
}
function Planner() {
  return (
    <div className="sv-calendar sv-window">
      <div className="sv-title">
        Content calendar <small>June · Example</small>
      </div>
      <div>
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
          <b key={day}>{day}</b>
        ))}
        {[
          "Reel",
          "",
          "Product shoot",
          "",
          "New menu",
          "",
          "Edit",
          "",
          "Stories",
          "",
          "Photo",
          "",
          "How-to reel",
          "",
          "Offer",
          "Poll",
          "",
          "Interview",
          "",
          "Review",
        ].map((item, i) => (
          <span key={i}>
            {i + 1 + 2 * Math.floor(i / 5)}
            {item && <b>{item}</b>}
          </span>
        ))}
      </div>
    </div>
  );
}
function MailPreview() {
  return (
    <div className="sv-mail">
      <div className="sv-window">
        <div className="sv-title">
          <Mail />
          Inbox • Weekend specials
        </div>
        <Photo file="/hero/restaurant.webp" hero alt="Restaurant menu" />
        <strong>Brunch is back.</strong>Reserve a table this Sunday.
      </div>
      <div className="sv-sms">
        <b>Messages</b>
        <p>The Urban Table: Sunday brunch starts at 10. Reply YES for a table.</p>
        <small>Sample SMS</small>
      </div>
    </div>
  );
}
export function ServiceHeroVisual({ service: s }: Props) {
  function render() {
    switch (s.hero) {
      case "chat":
        return <Chat />;
      case "search":
        return <SearchResult />;
      case "profile":
        return (
          <div className="sv-profile">
            <Photo file="founders" alt="" hero />
            <Photo file="calls" alt="" hero />
            <div className="sv-phone">
              <Photo file="/hero/urban-table.webp" alt="The Urban Table restaurant profile" hero />
            </div>
          </div>
        );
      case "laptop":
        return (
          <div className="sv-device">
            <Dashboard kind="laptop" />
          </div>
        );
      case "analytics":
        return <Dashboard kind="analytics" />;
      case "creatives":
        return <CreativeStack files={["founders", "calls", "jobs"]} hero />;
      case "mail":
        return <MailPreview />;
      case "workflow":
        return <Flow />;
      case "market":
      case "stage":
      case "studio":
      case "creator":
        return (
          <Photo
            file={s.hero}
            hero
            alt={
              {
                market: "A neighbourhood market stall at an apartment complex",
                stage: "Band on a blue-lit stage",
                studio: "Camera and lights set up for a product shoot",
                creator: "Creator demonstrating skincare to a phone camera",
              }[s.hero]
            }
          />
        );
    }
  }
  return (
    <div className="sd-visual sv-hero" data-visual={s.hero}>
      {render()}
    </div>
  );
}
function CampaignExamples({
  photo,
  reel,
  caption,
}: {
  photo: string;
  reel: string;
  caption: string;
}) {
  const post = portfolioPosts.find((p) => p.href.includes("/reel/" + reel + "/"))!;
  return (
    <div className="sv-campaign">
      <Photo file={photo} alt="" />
      <div>
        <strong>{caption}</strong>
        <span>{post.title}</span>
      </div>
      <a
        href={post.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={"View Instagram reel: " + post.title}
      >
        <Photo file={reel} alt="" />
        <span>Watch reel ?</span>
      </a>
    </div>
  );
}
export function OverviewVisual({ service: s }: Props) {
  function render() {
    switch (s.preview) {
      case "posts":
        return <CreativeStack files={["clean", "jobs", "repair"]} />;
      case "calendar":
        return <Planner />;
      case "nurture":
        return <Flow detail />;
      case "collab":
        return (
          <CampaignExamples photo={s.photo} reel="DbrwIyiv6_H" caption="Creator-led promotion" />
        );
      case "production":
        return <CampaignExamples photo={s.photo} reel="DebtU0wsXrb" caption="Studio to social" />;
      case "local":
        return (
          <CampaignExamples photo={s.photo} reel="DdEW_BavH5K" caption="Community activation" />
        );
      case "live":
        return (
          <div className="sv-example">
            <Photo file={s.photo} alt="Microphone under stage lighting" />
            <div>
              <b>Example live set</b>
              <span>Acoustic opening</span>
              <span>Full band set</span>
              <span>Audience requests</span>
            </div>
          </div>
        );
      default:
        return <Dashboard kind={s.preview} />;
    }
  }
  return (
    <div className="sd-visual sv-overview" data-visual={s.preview}>
      {render()}
    </div>
  );
}

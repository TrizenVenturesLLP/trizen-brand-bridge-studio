import {
  Heart,
  MessageCircle,
  ThumbsUp,
  Play,
  UserRound,
  Search,
  ArrowUpRight,
  PenTool,
  Music2,
  Settings,
  Mail,
  Send,
  Check,
  MapPin,
  Video,
} from "lucide-react";
function Graph() {
  return (
    <g>
      <path
        d="M92 181v-35h21v35m15 0v-55h21v55m15 0v-45h21v45m15 0v-78h21v78m15 0V88h21v93"
        fill="var(--primary)"
        fillOpacity=".38"
      />
      <path d="M80 181h203M88 126l51-32 35 16 72-59m-24 1 25-2-4 24" />
    </g>
  );
}
function Profile({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="34" fill="var(--navy)" />
      <UserRound x="-21" y="-21" size={42} strokeWidth={1} />
    </g>
  );
}
const art: Record<string, React.ReactNode> = {
  "performance-marketing": (
    <g>
      <path d="m125 184-20 39h16l19-28m79-9 22 37h14l-28-45M68 224h229" />
      <g transform="rotate(-25 169 122)">
        <ellipse cx="159" cy="119" rx="72" ry="97" fill="var(--navy)" />
        {[96, 71, 46, 20].map((r) => (
          <ellipse
            key={r}
            cx="179"
            cy="122"
            rx={r * 0.75}
            ry={r}
            fill={r === 20 ? "var(--orange)" : "var(--navy)"}
          />
        ))}
      </g>
      <path d="M178 118 322 16m-46 33 9-22L319 6l-7 17 24 2-32 21zM291 37l8-18m-2 15 18 2" />
    </g>
  ),
  seo: (
    <>
      <g transform="translate(0 37)">
        <Graph />
      </g>
      <rect x="52" y="26" width="255" height="54" rx="27" fill="var(--navy)" />
      <Search x="72" y="39" size={28} />
      <path d="M119 53h106" />
      <circle cx="279" cy="53" r="19" fill="var(--primary)" />
      <ArrowUpRight x="267" y="41" />
    </>
  ),
  "social-media": (
    <>
      <g transform="rotate(-10 150 116)">
        <rect x="74" y="29" width="147" height="171" rx="15" fill="var(--navy)" />
        <circle cx="95" cy="50" r="8" />
        <path d="M113 50h62M87 68h121v87H87zM87 137l37-37 34 35 18-18 32 29" />
        <Heart x="88" y="163" />
        <MessageCircle x="122" y="163" />
      </g>
      <rect x="208" y="56" width="87" height="130" rx="14" fill="var(--navy)" />
      <Play x="231" y="96" size={43} fill="var(--highlight)" />
      <ThumbsUp x="272" y="159" size={48} fill="var(--primary)" />
      <Heart x="249" y="15" size={32} />
    </>
  ),
  "influencer-marketing": (
    <>
      <path d="M91 100 180 58l90 42-90 86z" strokeDasharray="5 5" />
      <Profile x={85} y={103} />
      <Profile x={275} y={103} />
      <circle cx="180" cy="122" r="64" fill="var(--navy)" />
      <Profile x={180} y={115} />
      <Heart x="157" y="165" size={46} fill="var(--primary)" />
      <ThumbsUp x="222" y="26" size={38} />
      <MessageCircle x="101" y="162" size={32} />
    </>
  ),
  "content-marketing": (
    <>
      <path d="M109 33h151v181H109z" transform="rotate(10 180 120)" />
      <path d="M90 20h120l38 38v148H90z" fill="var(--navy)" />
      <path d="M210 20v38h38m-131 7h61m-61 25h99m-99 23h75m-75 28h91m-91 24h56" />
      <PenTool x="193" y="114" size={94} strokeWidth={0.55} fill="var(--primary)" />
    </>
  ),
  "photography-video": (
    <>
      <g transform="rotate(10 235 74)">
        <rect x="144" y="25" width="155" height="110" rx="10" fill="var(--navy)" />
        <Video x="204" y="41" size={45} strokeWidth={1} />
      </g>
      <path d="M64 93h49l16-24h68l16 24h48v111H64z" fill="var(--navy)" />
      <circle cx="162" cy="146" r="48" />
      <circle cx="162" cy="146" r="36" fill="var(--navy)" />
      <Play x="145" y="127" size={38} fill="var(--highlight)" />
      <path d="M77 81h23m126 29h18" />
    </>
  ),
  "whatsapp-marketing": (
    <>
      <rect x="116" y="16" width="125" height="210" rx="21" fill="var(--navy)" />
      <path d="M157 29h43m-36 184h30" />
      <path d="M60 61h141v59h-97l-22 17v-17H60z" fill="var(--primary)" />
      <path d="M80 81h101M80 99h61" />
      <path d="M161 136h143v49h-20v16l-22-16H161z" fill="var(--navy)" />
      <Check x="265" y="148" />
      <path d="M176 160h69" />
    </>
  ),
  "email-sms": (
    <>
      <rect x="65" y="68" width="216" height="131" rx="12" fill="var(--navy)" />
      <path d="m68 72 105 80L279 72M68 195l78-63m54 0 78 63" />
      <circle cx="277" cy="67" r="30" fill="var(--primary)" />
      <path d="M277 52v19m0 6v4" strokeWidth="4" />
      <MessageCircle x="88" y="21" size={69} fill="var(--navy)" strokeWidth={0.65} />
      <path d="M106 55h34" />
    </>
  ),
  "marketing-automation": (
    <>
      <path d="M70 120h220M180 120V51h89m-89 69v69h89" strokeDasharray="5 4" />
      {[51, 120, 189].map((y) => (
        <circle key={y} cx="278" cy={y} r="27" fill="var(--navy)" />
      ))}
      <Mail x="266" y="39" />
      <Send x="266" y="108" />
      <Check x="266" y="177" />
      <circle cx="180" cy="120" r="46" fill="var(--primary)" />
      <Settings x="148" y="88" size={64} strokeWidth={0.8} />
      <Profile x={70} y={120} />
    </>
  ),
  "community-marketing": (
    <>
      <path d="M37 210h288" />
      {[78, 144, 103].map((h, i) => (
        <g key={h} transform={`translate(${60 + i * 82} ${210 - h})`}>
          <rect width="78" height={h} fill="var(--navy)" />
          {Array.from({ length: Math.floor((h - 16) / 25) }, (_, j) => (
            <path
              key={j}
              transform={`translate(11 ${10 + j * 25})`}
              d="M0 0h12v14H0zM22 0h12v14H22zM44 0h12v14H44z"
              fill="var(--primary)"
            />
          ))}
          <path d={`M29 ${h}v-21h20v21`} />
        </g>
      ))}
      <MapPin x="151" y="5" size={60} fill="var(--primary)" strokeWidth={0.8} />
    </>
  ),
  "band-explorers": (
    <>
      <g stroke="var(--highlight)">
        {Array.from({ length: 33 }, (_, i) => {
          const h = 9 + Math.sin(i * 0.56) ** 2 * 40;
          return <path key={i} d={`M${37 + i * 9} ${125 - h}v${2 * h}`} />;
        })}
      </g>
      <g transform="rotate(20 180 120)">
        <rect x="142" y="22" width="76" height="125" rx="38" fill="var(--navy)" />
        <path d="M129 98v14a51 51 0 0 0 102 0V98m-51 65v46m-34 0h68M143 69h74m-74 14h74m-74 14h74" />
      </g>
      <Music2 x="67" y="37" size={48} strokeWidth={1} />
      <Music2 x="249" y="151" size={55} strokeWidth={1} />
    </>
  ),
  "strategy-analytics": (
    <>
      <rect x="58" y="30" width="244" height="174" rx="14" fill="var(--navy)" />
      <Graph />
      <circle cx="271" cy="76" r="41" fill="var(--navy)" />
      <path d="M271 76V35a41 41 0 0 1 37 59z" fill="var(--primary)" />
      <path d="M125 222h112m-57-18v18" />
    </>
  ),
};
export function ServiceIllustration({ slug }: { slug: string }) {
  return (
    <svg
      viewBox="0 0 360 240"
      aria-hidden="true"
      className="mx-auto w-full max-w-[290px] md:max-w-[440px]"
      fill="none"
      stroke="var(--highlight)"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g stroke="var(--highlight)" strokeWidth="1" transform="rotate(-14 180 120)">
        <ellipse cx="180" cy="120" rx="178" ry="52" opacity=".6" />
        <path d="M39 57Q83 22 137 27M238 212Q289 207 322 178" strokeDasharray="2 5" />
        <g fill="var(--orange)" className="motion-safe:animate-pulse">
          <circle cx="39" cy="57" r="4" />
          <circle cx="322" cy="178" r="4" />
          <circle cx="17" cy="141" r="3" />
          <circle cx="341" cy="98" r="3" />
        </g>
      </g>
      {art[slug]}
    </svg>
  );
}

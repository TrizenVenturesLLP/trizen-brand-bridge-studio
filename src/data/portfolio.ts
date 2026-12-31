export const portfolioPosts = [
  {
    handle: "trizenindia",
    title: "When a customer call goes unanswered",
    href: "https://www.instagram.com/p/DhVkrDWzBbj/",
  },
  {
    handle: "trizencommunity",
    title: "Astronomy event highlights",
    href: "https://www.instagram.com/p/Df3iKITE865/",
  },
  {
    handle: "extrahand.in",
    title: "Home cleaning in Warangal",
    href: "https://www.instagram.com/p/DhSmqr5iVeQ/",
  },
  {
    handle: "trizenacademy",
    title: "Choosing a final-year project",
    href: "https://www.instagram.com/p/DhVUuL7BBhV/",
  },
  {
    handle: "drstethos",
    title: "Helping doctors discover hospital jobs",
    href: "https://www.instagram.com/p/DerSe_MlOuM/",
  },
  {
    handle: "extrahand.in",
    title: "Local help in Kakinada",
    href: "https://www.instagram.com/p/DhQHc8ki8xu/",
  },
  {
    handle: "trizenindia",
    title: "Automating WhatsApp replies with Trizen Dialog",
    href: "https://www.instagram.com/reel/DhiOSCDTL79/?jplx=d2N0aGR6ZGdhZHF6",
  },
  {
    handle: "trizencommunity",
    title: "ExtraHand supports the Hyderabad Founders Network",
    href: "https://www.instagram.com/reel/DdEW_BavH5K/?fqnt=emphbWEwNWo4Mmc4",
  },
  {
    handle: "extrahand.in",
    title: "Bathroom cleaning with ExtraHand",
    href: "https://www.instagram.com/reel/De8WMr3vxX2/?gwpx=cTh3azdodzlrYjk1",
  },
  {
    handle: "extrahand.in",
    title: "Even a dinosaur needs an ExtraHand",
    href: "https://www.instagram.com/reel/Df7NS8bvsVX/?dmpr=MW1jZjcyaXJvMm42OQ==",
  },
  {
    handle: "trizenacademy",
    title: "Final-year project deadline in 30 days?",
    href: "https://www.instagram.com/reel/Dg-ETNZBDqO/?gwpx=MWpramJ5bjJ2NnEyaw==",
  },
  {
    handle: "drstethos",
    title: "Apply directly to hospitals with DrStethos",
    href: "https://www.instagram.com/reel/DeizTAxMgXb/?lqvp=MW44aTRtYmcxZ2Z6Ng==",
  },
  {
    handle: "extrahand.in",
    title: "Booking 20+ home services in the ExtraHand app",
    href: "https://www.instagram.com/reel/DfJRuervVID/?dmpr=MTM1eDl0aGdobmgxYQ==",
  },
  {
    handle: "extrahand.in",
    title: "Book a carpenter for home repairs",
    href: "https://www.instagram.com/p/DgIDmGJvOjQ/?bqrl=ZTZic2F1eXFtaHlz",
  },
  {
    handle: "trizenindia",
    title: "Five signs your business needs a tech upgrade",
    href: "https://www.instagram.com/reel/DhQVmF1zpfq/?hvrq=MXV3bHg0MTkya2V0eg==",
  },
  {
    handle: "trizencommunity",
    title: "A speaker previews the Hyderabad founders meetup",
    href: "https://www.instagram.com/reel/Dc1HJmfJGjL/?avpt=bTM0ZG81cHJ5MXdy",
  },
  {
    handle: "extrahand.in",
    title: "Independence Day with the ExtraHand team",
    href: "https://www.instagram.com/reel/DcJLvZYvjxQ/?evlk=MXBreDRvN25qaDU2eA==",
  },
  {
    handle: "trizenacademy",
    title: "CSE/AI/ML project stressing you out?",
    href: "https://www.instagram.com/reel/DRWf-BXiKz_/?hvrq=cHVmcXZnNmtrNW96",
  },
  {
    handle: "drstethos",
    title: "Three tips for hospitals hiring doctors",
    href: "https://www.instagram.com/reel/DebtU0wsXrb/?gwpx=bG9heXdwMTdsNDBj",
  },
  {
    handle: "extrahand.in",
    title: "Book household help by the hour",
    href: "https://www.instagram.com/reel/DbrwIyiv6_H/?hvrq=MWVlOGN2bzBkaGl5ZQ==",
  },
] as const;

export type PortfolioHandle = (typeof portfolioPosts)[number]["handle"];

export const portfolioClients: Record<PortfolioHandle, string> = {
  trizenindia: "Trizen India",
  trizencommunity: "Trizen Community",
  "extrahand.in": "ExtraHand",
  trizenacademy: "Trizen Academy",
  drstethos: "DrStethos",
};

// Covers in public/work use <Instagram shortcode>.jpg except for these existing files.
const coverOverrides: Record<string, string> = {
  Df3iKITE865: "Df3iKITE865.webp",
  DerSe_MlOuM: "DerSe_MlOuM.webp",
  "Dg-ETNZBDqO": "trizen-academy-final-year-project.jpg",
  "DRWf-BXiKz_": "trizen-academy-aiml-project.jpg",
};

export const campaignImages = portfolioPosts.map((post) => {
  const shortcode = new URL(post.href).pathname.split("/")[2];
  if (!shortcode) throw new Error(`Missing Instagram post ID in ${post.href}`);

  const image = coverOverrides[shortcode] ?? `${shortcode}.jpg`;
  return { ...post, image, src: `/work/${image}` };
});

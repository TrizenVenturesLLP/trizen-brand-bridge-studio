export const portfolioPosts = [
  {
    handle: "trizenindia",
    title: "When a customer call goes unanswered",
    image: "DhVkrDWzBbj.jpg",
  },
  { handle: "trizencommunity", title: "Astronomy event highlights", image: "Df3iKITE865.webp" },
  { handle: "extrahand.in", title: "Home cleaning in Warangal", image: "DhSmqr5iVeQ.jpg" },
  { handle: "trizenacademy", title: "Choosing a final-year project", image: "DhVUuL7BBhV.jpg" },
  {
    handle: "drstethos",
    title: "Helping doctors discover hospital jobs",
    image: "DerSe_MlOuM.webp",
  },
  { handle: "extrahand.in", title: "Local help in Kakinada", image: "DhQHc8ki8xu.jpg" },
  {
    handle: "trizenindia",
    title: "Building consistent brand visibility",
    image: "DhVkrDWzBbj.jpg",
  },
  {
    handle: "trizencommunity",
    title: "Community events made memorable",
    image: "Df3iKITE865.webp",
  },
  { handle: "extrahand.in", title: "Local service discovery campaign", image: "DhSmqr5iVeQ.jpg" },
  { handle: "trizenacademy", title: "Guiding the next generation", image: "DhVUuL7BBhV.jpg" },
  {
    handle: "drstethos",
    title: "Connecting doctors with opportunities",
    image: "DerSe_MlOuM.webp",
  },
  { handle: "extrahand.in", title: "Trusted local help, delivered", image: "DhQHc8ki8xu.jpg" },
  {
    handle: "trizenindia",
    title: "Clear communication for growing brands",
    image: "DhVkrDWzBbj.jpg",
  },
  {
    handle: "trizencommunity",
    title: "Experiences that bring people together",
    image: "Df3iKITE865.webp",
  },
  { handle: "extrahand.in", title: "Hyperlocal campaign reach", image: "DhSmqr5iVeQ.jpg" },
  { handle: "trizenacademy", title: "Education campaign storytelling", image: "DhVUuL7BBhV.jpg" },
  { handle: "drstethos", title: "Healthcare audience engagement", image: "DerSe_MlOuM.webp" },
  { handle: "extrahand.in", title: "Neighborhood marketing that works", image: "DhQHc8ki8xu.jpg" },
  {
    handle: "trizenindia",
    title: "Turning everyday enquiries into brand moments",
    image: "DhVkrDWzBbj.jpg",
  },
  {
    handle: "trizencommunity",
    title: "Stories from a community in motion",
    image: "Df3iKITE865.webp",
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

export const campaignImages = portfolioPosts.map((post) => ({
  ...post,
  src: `/work/${post.image}`,
  href: `https://www.instagram.com/p/${post.image.split(".")[0]}/`,
}));

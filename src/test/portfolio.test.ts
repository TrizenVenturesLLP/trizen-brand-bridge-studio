import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { campaignImages } from "@/data/portfolio";

describe("campaign Instagram links", () => {
  it("keeps all entries and uses a distinct local cover for each Instagram post", () => {
    const ids = campaignImages.map(({ href }) => new URL(href).pathname.split("/")[2]);
    const titles = campaignImages.map(({ title }) => title.trim().toLowerCase());
    const covers = campaignImages.map(({ src }) => readFileSync(`public${src}`, "base64"));

    expect(campaignImages).toHaveLength(20);
    expect(new Set(titles).size).toBe(campaignImages.length);
    expect(new Set(ids).size).toBe(campaignImages.length);
    expect(new Set(covers).size).toBe(campaignImages.length);
  });

  it("keeps all eight ExtraHand posts in the filter", () => {
    const posts = campaignImages.filter((post) => post.handle === "extrahand.in");
    expect(posts).toHaveLength(8);
    expect(posts.map((post) => post.image)).toEqual(
      expect.arrayContaining([
        "De8WMr3vxX2.jpg",
        "DfJRuervVID.jpg",
        "Df7NS8bvsVX.jpg",
        "DgIDmGJvOjQ.jpg",
        "DcJLvZYvjxQ.jpg",
        "DbrwIyiv6_H.jpg",
      ]),
    );
  });

  it("keeps the first Trizen Academy post and updates the next two reels", () => {
    const academyLinks = campaignImages
      .filter((post) => post.handle === "trizenacademy")
      .map(({ href, image, title }) => ({ href, image, title }));

    expect(academyLinks).toEqual([
      {
        href: "https://www.instagram.com/p/DhVUuL7BBhV/",
        image: "DhVUuL7BBhV.jpg",
        title: "Choosing a final-year project",
      },
      {
        href: "https://www.instagram.com/reel/Dg-ETNZBDqO/?gwpx=MWpramJ5bjJ2NnEyaw==",
        image: "trizen-academy-final-year-project.jpg",
        title: "Final-year project deadline in 30 days?",
      },
      {
        href: "https://www.instagram.com/reel/DRWf-BXiKz_/?hvrq=cHVmcXZnNmtrNW96",
        image: "trizen-academy-aiml-project.jpg",
        title: "CSE/AI/ML project stressing you out?",
      },
    ]);
  });

  it("uses the supplied links for the selected Trizen Community posts", () => {
    const communityLinks = campaignImages
      .filter((post) => post.handle === "trizencommunity")
      .map(({ href, title }) => ({ href, title }));

    expect(communityLinks).toEqual([
      {
        href: "https://www.instagram.com/p/Df3iKITE865/",
        title: "Astronomy event highlights",
      },
      {
        href: "https://www.instagram.com/reel/DdEW_BavH5K/?fqnt=emphbWEwNWo4Mmc4",
        title: "ExtraHand supports the Hyderabad Founders Network",
      },
      {
        href: "https://www.instagram.com/reel/Dc1HJmfJGjL/?avpt=bTM0ZG81cHJ5MXdy",
        title: "A speaker previews the Hyderabad founders meetup",
      },
    ]);
  });

  it("uses the supplied links for the second and third Trizen India posts", () => {
    const indiaLinks = campaignImages
      .filter((post) => post.handle === "trizenindia")
      .map((post) => post.href);

    expect(indiaLinks).toEqual([
      "https://www.instagram.com/p/DhVkrDWzBbj/",
      "https://www.instagram.com/reel/DhiOSCDTL79/?jplx=d2N0aGR6ZGdhZHF6",
      "https://www.instagram.com/reel/DhQVmF1zpfq/?hvrq=MXV3bHg0MTkya2V0eg==",
    ]);
  });

  it("shows three distinct DrStethos links", () => {
    const drStethosLinks = campaignImages
      .filter((post) => post.handle === "drstethos")
      .map((post) => post.href);

    expect(drStethosLinks).toEqual([
      "https://www.instagram.com/p/DerSe_MlOuM/",
      "https://www.instagram.com/reel/DeizTAxMgXb/?lqvp=MW44aTRtYmcxZ2Z6Ng==",
      "https://www.instagram.com/reel/DebtU0wsXrb/?gwpx=bG9heXdwMTdsNDBj",
    ]);
  });
});

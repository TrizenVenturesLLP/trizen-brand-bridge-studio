import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, PenTool, Users } from "lucide-react";
import "./home-about.css";

export function HomeAbout() {
  return (
    <section className="home-about" aria-labelledby="about-trizen-heading">
      <div className="home-about-inner">
        <div className="home-about-copy">
          <p className="home-about-label">About Trizen Marketing</p>
          <h2 id="about-trizen-heading">
            Creativity meets
            <em>
              business{" "}
              <span>
                growth
                <svg aria-hidden="true" viewBox="0 0 240 24">
                  <path
                    d="M5 19Q115 -2 235 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              .
            </em>
          </h2>
          <p className="home-about-description">
            We work with local businesses to plan campaigns, create posts and reels, and track what
            brings customers through the door.
          </p>
          <ul>
            <li>
              <Compass aria-hidden="true" />
              Strategy
            </li>
            <li>
              <PenTool aria-hidden="true" />
              Creative
              <br />
              content
            </li>
            <li>
              <Users aria-hidden="true" />
              Dedicated
              <br />
              team
            </li>
          </ul>
          <Link to="/about">
            More About Us <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <img
          src="/hero/citrus-pop.webp"
          width="894"
          height="775"
          loading="lazy"
          alt="The team planning a Citrus Pop campaign, photographing the drink and showcasing the finished social post."
        />
      </div>
    </section>
  );
}

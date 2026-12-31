import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL, Eyebrow } from "@/components/marketing-site";
import { ServiceDetailPage } from "@/components/service-detail";
import { serviceDetails } from "@/data/service-details";
export const Route = createFileRoute("/band-explorers")({
  component: BandExplorersPage,
  head: () => ({
    meta: [
      { title: "Band Explorers | Live Music & Entertainment" },
      {
        name: "description",
        content:
          "Book Band Explorers for corporate events, restaurants, weddings, private parties and community celebrations.",
      },
    ],
  }),
});
const occasions = [
  [
    "Corporate Events",
    "Bring energy to annual celebrations, employee gatherings and corporate parties.",
  ],
  [
    "Restaurants & Cafés",
    "Create a welcoming atmosphere with live music that complements the dining experience.",
  ],
  [
    "Weddings & Celebrations",
    "Make weddings, engagements, receptions and anniversaries memorable with live entertainment.",
  ],
  [
    "Private Parties",
    "Add a personal touch to birthdays, family gatherings and private celebrations.",
  ],
  [
    "Apartment & Community Events",
    "Bring residents together through live performances at celebrations and festivals.",
  ],
  [
    "Brand Promotions",
    "Create engaging customer experiences at store openings and product launches.",
  ],
];
const faqs: [string, string][] = [
  [
    "What types of events do you perform at?",
    "We perform at corporate events, weddings, private parties, restaurants, cafés, community gatherings and promotional events.",
  ],
  [
    "How much does it cost to book Band Explorers?",
    "Pricing depends on the event location, performance duration, band configuration and technical requirements.",
  ],
  [
    "Can we request specific songs?",
    "You can share preferred songs and music styles during the booking discussion, subject to the band's repertoire and preparation time.",
  ],
  [
    "Do you perform outside Hyderabad?",
    "Outstation performances can be discussed based on availability, location and travel arrangements.",
  ],
];
const experience = [
  ["Personalized music selection", "Music suited to your audience and event preferences."],
  ["Versatile performances", "From relaxed acoustic evenings to energetic celebrations."],
  ["Audience engagement", "Interactive performances that invite guests to participate."],
  ["Event coordination", "Performance requirements, schedules and arrangements handled clearly."],
  ["Music for every occasion", "Performances planned around the nature of your celebration."],
  ["Memorable experiences", "Musical moments guests remember long after the event."],
];
const bookingSteps = [
  ["Share your event details", "Tell us your event type, date, location and requirements."],
  ["Check availability", "We check performance availability for your preferred date."],
  ["Customize your experience", "Discuss music preferences, duration and quotation."],
  ["Confirm your booking", "Finalize arrangements and get ready for your event."],
];
function Booking() {
  const [email, setEmail] = useState("");
  function prepareEnquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Array.from(
      new FormData(e.currentTarget),
      ([name, value]) => name + ": " + value,
    ).join("\n");
    setEmail(
      "mailto:" +
        CONTACT_EMAIL +
        "?subject=Band%20Explorers%20availability&body=" +
        encodeURIComponent(body),
    );
  }
  return (
    <section id="booking" className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:px-12 lg:py-24">
        <div>
          <Eyebrow light>Let's make it happen</Eyebrow>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
            Bring Band Explorers to your next event.
          </h2>
          <p className="mt-5 leading-7 text-secondary">
            Planning a celebration, corporate gathering or special occasion? Share your event
            details and let us help create a memorable live music experience.
          </p>
        </div>
        <form
          onSubmit={prepareEnquiry}
          onChange={() => setEmail("")}
          className="grid gap-4 rounded-2xl bg-white p-6 text-foreground sm:grid-cols-2 sm:p-8"
        >
          <input
            name="Full name"
            aria-label="Full name"
            required
            placeholder="Full name"
            className="h-12 rounded-lg border px-4 sm:col-span-1"
          />
          <input
            name="Contact number"
            aria-label="Contact number"
            required
            type="tel"
            placeholder="Contact number"
            className="h-12 rounded-lg border px-4"
          />
          <input
            name="Email address"
            aria-label="Email address"
            type="email"
            placeholder="Email address"
            className="h-12 rounded-lg border px-4"
          />
          <select name="Event type" aria-label="Event type" className="h-12 rounded-lg border px-4">
            <option>Event type</option>
            <option>Corporate Event</option>
            <option>Wedding</option>
            <option>Restaurant & Café</option>
            <option>Private Celebration</option>
            <option>Community Event</option>
          </select>
          <input
            name="Event date"
            aria-label="Event date"
            type="date"
            className="h-12 rounded-lg border px-4"
          />
          <input
            name="Event location"
            aria-label="Event location"
            placeholder="Event location"
            className="h-12 rounded-lg border px-4"
          />
          <textarea
            name="Special requirements"
            aria-label="Special requirements"
            placeholder="Special requirements"
            className="min-h-28 resize-y rounded-lg border p-4 sm:col-span-2"
          />
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-trizen-blue px-5 text-sm font-bold text-white sm:col-span-2"
          >
            Check Availability <ArrowRight size={16} />
          </button>
          {email && (
            <a className="sm:col-span-2 text-primary underline" href={email}>
              Open email to send your enquiry
            </a>
          )}
        </form>
      </div>
    </section>
  );
}
function BandExplorersPage() {
  const band = serviceDetails.find((s) => s.slug === "band-explorers")!;
  return (
    <ServiceDetailPage
      service={{
        ...band,
        name: "Band Explorers",
        questions: [
          ...band.questions,
          ...faqs.filter(([title]) => !band.questions.some(([q]) => q === title)),
        ],
      }}
      bookingForm={<Booking />}
      occasions={
        <section id="occasions" className="bg-[#f6f8fc]">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 sd-space">
            <h2 className="sd-heading">Live music for every occasion.</h2>
            <p className="mt-4">
              Band Explorers plans live performances around your audience, venue and celebration.
            </p>
            <ul className="grid gap-6 mt-8 sm:grid-cols-2 lg:grid-cols-3">
              {occasions.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            {[
              ["The Band Explorers experience", experience],
              ["Booking process", bookingSteps],
            ].map(
              ([label, items]) =>
                typeof label === "string" &&
                Array.isArray(items) && (
                  <details className="mt-6 border-t pt-4" key={label}>
                    <summary className="cursor-pointer font-semibold">{label}</summary>
                    <ul className="grid gap-6 mt-6 sm:grid-cols-2">
                      {items.map(([title, text]) => (
                        <li key={title}>
                          <h3>{title}</h3>
                          <p>{text}</p>
                        </li>
                      ))}
                    </ul>
                  </details>
                ),
            )}
          </div>
        </section>
      }
    />
  );
}
